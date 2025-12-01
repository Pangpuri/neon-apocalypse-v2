// lib/cart/CartEvents.ts
"use client";

import type { CartItem, CartSummary, Coupon } from "@/lib/types/cart";
import type { SupportedCurrency } from "@/lib/pricing/PriceCalculator";
import { CartError } from "@/lib/cart/CartError";

/**
 * @typedef {Object} CartEvent
 * @description Defines the union type for all possible events related to the Cart, 
 * Checkout process, and Order lifecycle. This uses discriminated unions based on the `type` property.
 * * ✅ Includes all events related to Cart, Checkout, and Order.
 * ✅ Uses Record<string, never> for events with no specific payload data.
 * ✅ Comprehensive error events added across the lifecycle.
 */
export type CartEvent =
  // ----------------------------------------------------------------------
  // Cart Events (State Modification & Persistence)
  // ----------------------------------------------------------------------
  | { type: "cart/changed"; payload: { items: CartItem[]; summary: CartSummary } } // Fired after any operation that modifies items or summary.
  | { type: "cart/itemAdded"; payload: { item: CartItem } }
  | { type: "cart/itemRemoved"; payload: { sku: string } }
  | { type: "cart/quantityUpdated"; payload: { sku: string; quantity: number } }
  | { type: "cart/couponApplied"; payload: { coupon: Coupon } }
  | { type: "cart/couponRemoved"; payload: { code: string } }
  | { type: "cart/currencyChanged"; payload: { currency: SupportedCurrency } }
  | { type: "cart/cleared"; payload: Record<string, never> } // When the cart is emptied.
  | { type: "cart/saved"; payload: Record<string, never> } // When cart state is persisted to storage.
  | { type: "cart/loaded"; payload: Record<string, never> } // When cart state is loaded from storage.
  | { type: "cart/error"; payload: { error: CartError } } // Generic error during cart operations.

  // ----------------------------------------------------------------------
  // Checkout Events (Payment & Fulfillment Transition)
  // ----------------------------------------------------------------------
  | { type: "checkout/success"; payload: { orderId: string; transactionId: string } } // Final successful completion.
  | { type: "checkout/fail"; payload: { orderId: string; message: string } } // Checkout initiated but failed (e.g., payment rejected).
  | { type: "checkout/requiresAction"; payload: { orderId: string; action: string } } // Payment requires 3D secure or other external steps.
  | { type: "checkout/error"; payload: { error: CartError } } // System error during the checkout process.

  // ----------------------------------------------------------------------
  // Order Events (Post-Checkout Lifecycle)
  // ----------------------------------------------------------------------
  | { type: "order/created"; payload: { orderId: string; summary: CartSummary } } // Initial order object created.
  | { type: "order/paymentProcessing"; payload: { orderId: string } }
  | { type: "order/paid"; payload: { orderId: string } } // Payment received successfully.
  | { type: "order/failed"; payload: { orderId: string; reason: string } } // Order failed (e.g., inventory or payment issues).
  | { type: "order/cancelled"; payload: { orderId: string } }
  | { type: "order/updated"; payload: { orderId: string; status: string } } // Generic status update.
  | { type: "order/error"; payload: { error: CartError } }; // Generic error during order management.

/**
 * @class CartEventBus
 * @description Implements a simple Publish/Subscribe mechanism for all CartEvents.
 * Components and services can subscribe to specific events without direct dependency on the CartProvider state.
 * * ✅ Simple pub/sub system for CartEvent.
 * ✅ Supports optional metadata like timestamp and source.
 */
export class CartEventBus {
  // Array of listener functions waiting for events. The function signature includes optional meta data.
  private listeners: Array<
    (e: CartEvent & { meta?: { timestamp: number; source?: string } }) => void
  > = [];

  /**
   * @method emit
   * @description Publishes an event to all subscribed listeners. Automatically adds a timestamp.
   * @param {CartEvent} event The event object to publish.
   * @param {object} [meta] Optional metadata (e.g., source component).
   */
  emit(event: CartEvent, meta?: { timestamp?: number; source?: string }) {
    // Create an enriched event object, adding the current timestamp.
    const enriched = { ...event, meta: { timestamp: Date.now(), ...meta } };
    // Notify all listeners.
    this.listeners.forEach((listener) => listener(enriched));
  }

  /**
   * @method subscribe
   * @description Adds a listener function to the bus.
   * @param {function} listener The function to call when an event is emitted.
   * @returns {function} An unsubscribe function to remove the listener.
   */
  subscribe(
    listener: (e: CartEvent & { meta?: { timestamp: number; source?: string } }) => void
  ) {
    this.listeners.push(listener);
    
    // Returns a cleanup function (common pattern in React's useEffect).
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }
}