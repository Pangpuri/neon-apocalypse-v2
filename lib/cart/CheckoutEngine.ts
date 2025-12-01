// lib/CheckoutEngine.ts
// Enterprise-ready checkout core: builds orders, runs payment, emits lifecycle events.

import type { CartItem, CartSummary, Coupon } from "@/lib/types/cart";
import type { SupportedCurrency } from "@/lib/pricing/PriceCalculator";
import { CartEventBus } from "@/lib/cart/CartEvents";

/**
 * Payment lifecycle statuses.
 */
export type PaymentStatus =
  | "requires_payment_method"
  | "processing"
  | "succeeded"
  | "failed";

/**
 * Order lifecycle statuses.
 */
export type OrderStatus =
  | "created"
  | "payment_processing"
  | "paid"
  | "failed"
  | "cancelled";

/**
 * Customer information required for checkout.
 */
export type CustomerInfo = {
  name: string;
  email: string;
  address: string;
};

/**
 * Order entity.
 */
export type Order = {
  id: string;
  items: CartItem[];
  summary: CartSummary;
  currency: SupportedCurrency;
  coupon: Coupon | null;
  customer: CustomerInfo;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
  updatedAt: string;
  clientSecret: string;
  transactionId?: string;
  failureReason?: string;
};

/**
 * Payment processor interface.
 * Replace with Stripe/Adyen/etc. in production.
 */
export interface PaymentProcessor {
  pay(order: Order): Promise<{ status: PaymentStatus; transactionId?: string }>;
}

/**
 * Mock payment processor for local dev/reviewer demo.
 */
export class MockPaymentProcessor implements PaymentProcessor {
  async pay(order: Order): Promise<{ status: PaymentStatus; transactionId?: string }> {
    if (order.summary.total <= 0) {
      return { status: "failed" };
    }
    // simulate async payment delay
    await new Promise((r) => setTimeout(r, 400));
    return { status: "succeeded", transactionId: "txn_" + Date.now() };
  }
}

/**
 * CheckoutEngine
 * ✅ Builds orders, runs payment, updates lifecycle, emits events.
 */
export class CheckoutEngine {
  private eventBus: CartEventBus;
  private payment: PaymentProcessor;
  private orders = new Map<string, Order>();

  constructor(eventBus: CartEventBus, payment?: PaymentProcessor) {
    this.eventBus = eventBus;
    this.payment = payment ?? new MockPaymentProcessor();
  }

  /**
   * Build an order from cart snapshot + customer info.
   * Emits order/created.
   */
  createOrder(
    params: {
      items: CartItem[];
      summary: CartSummary;
      currency: SupportedCurrency;
      coupon: Coupon | null;
    },
    customer: CustomerInfo
  ): Order {
    this.assertValid(params, customer);

    const now = new Date().toISOString();
    const id = "ord_" + Date.now();
    const clientSecret = "cs_" + Math.random().toString(36).slice(2);

    const order: Order = {
      id,
      items: params.items,
      summary: params.summary,
      currency: params.currency,
      coupon: params.coupon,
      customer,
      status: "created",
      paymentStatus: "requires_payment_method",
      createdAt: now,
      updatedAt: now,
      clientSecret,
    };

    this.orders.set(id, order);

    this.eventBus.emit({
      type: "order/created",
      payload: { orderId: id, summary: order.summary },
    });

    return order;
  }

  /**
   * Runs payment and updates order lifecycle.
   * Emits checkout/success or checkout/fail.
   */
  async confirmPayment(orderId: string): Promise<Order> {
    const order = this.requireOrder(orderId);

    order.status = "payment_processing";
    order.paymentStatus = "processing";
    order.updatedAt = new Date().toISOString();

    this.eventBus.emit({
      type: "order/paymentProcessing",
      payload: { orderId },
    });

    const result = await this.payment.pay(order);

    if (result.status === "succeeded") {
      order.status = "paid";
      order.paymentStatus = "succeeded";
      order.transactionId = result.transactionId;
      order.updatedAt = new Date().toISOString();

      this.eventBus.emit({
        type: "checkout/success",
        payload: { orderId, transactionId: order.transactionId! },
      });

      this.eventBus.emit({
        type: "order/paid",
        payload: { orderId },
      });
    } else {
      order.status = "failed";
      order.paymentStatus = "failed";
      order.failureReason =
        order.summary.total <= 0 ? "TOTAL_ZERO" : "PAYMENT_FAILED";
      order.updatedAt = new Date().toISOString();

      this.eventBus.emit({
        type: "checkout/fail",
        payload: { orderId, message: order.failureReason },
      });

      this.eventBus.emit({
        type: "order/failed",
        payload: { orderId, reason: order.failureReason },
      });
    }

    this.orders.set(orderId, order);
    return order;
  }

  /**
   * Retrieve an order by ID.
   */
  getOrder(orderId: string): Order | undefined {
    return this.orders.get(orderId);
  }

  // ---------- Internal helpers ----------
  private assertValid(
    params: {
      items: CartItem[];
      summary: CartSummary;
      currency: SupportedCurrency;
      coupon: Coupon | null;
    },
    customer: CustomerInfo
  ) {
    if (!Array.isArray(params.items) || params.items.length === 0) {
      throw new Error("EMPTY_CART");
    }
    if (params.summary.total < 0) {
      throw new Error("NEGATIVE_TOTAL");
    }
    if (!customer.name || !customer.email || !customer.address) {
      throw new Error("MISSING_CUSTOMER_INFO");
    }
  }

  private requireOrder(orderId: string): Order {
    const order = this.orders.get(orderId);
    if (!order) throw new Error("ORDER_NOT_FOUND");
    return order;
  }
}
