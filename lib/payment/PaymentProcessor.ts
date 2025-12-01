// lib/payment/PaymentProcessor.ts
// Full-featured PaymentProcessor: local-first mock with optional connectors for Stripe, PayPal, PromptPay.
// Customers can replace the mock implementation with real SDK calls.
// Provides unified result format for CartEngine checkout.

import type { PaymentMethod, PaymentResult } from "@/lib/types/payment";

export interface PaymentRequest {
  method: PaymentMethod;
  amount: number;
  currency: string;
  items: {
    sku: string;
    name: string;
    quantity: number;
    price: number;
  }[];
}

export class PaymentProcessor {
  // ✅ Process payment request
  // This method simulates payment processing locally.
  // Customers can replace the switch-case with real SDK integrations.
  static async process(req: PaymentRequest): Promise<PaymentResult> {
    try {
      switch (req.method) {
        case "stripe":
          return await this.mockStripe(req);
        case "paypal":
          return await this.mockPayPal(req);
        case "promptpay":
          return await this.mockPromptPay(req);
        default:
          return { status: "fail", message: `Unsupported payment method: ${req.method}` };
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected payment error";
      return { status: "fail", message };
    }
  }

  // === Mock Implementations ==================================================

  // ✅ Stripe mock
  // Simulates a successful payment with a generated transactionId.
  private static async mockStripe(req: PaymentRequest): Promise<PaymentResult> {
    // Example: integrate Stripe SDK here
    const transactionId = `stripe_${Date.now()}`;
    return {
      status: "success",
      transactionId,
      message: `Stripe payment confirmed: ${req.amount} ${req.currency}`,
    };
  }

  // ✅ PayPal mock
  // Simulates a payment requiring additional user action (e.g., redirect).
  private static async mockPayPal(req: PaymentRequest): Promise<PaymentResult> {
    // Example: integrate PayPal SDK here
    return {
      status: "requires_action",
      message: "Redirect to PayPal for approval",
    };
  }

  // ✅ PromptPay mock
  // Simulates a fail scenario (e.g., QR expired).
  private static async mockPromptPay(req: PaymentRequest): Promise<PaymentResult> {
    // Example: integrate PromptPay API here
    return {
      status: "fail",
      message: "PromptPay QR expired or invalid",
    };
  }
}