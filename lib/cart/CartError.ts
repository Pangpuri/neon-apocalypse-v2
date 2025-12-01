// lib/CartError.ts
// Custom error class for CartEngine and related modules.
// Provides standardized error codes and messages for easier debugging and UI handling.

/**
 * ✅ Error codes standardized for CartEngine + CheckoutEngine
 */
export type CartErrorCode =
  | "INVALID_QUANTITY"
  | "MAX_QUANTITY_EXCEEDED"
  | "ITEM_NOT_FOUND"
  | "OUT_OF_STOCK"
  | "CURRENCY_MISSING"
  | "COUPON_EXPIRED"
  | "COUPON_INVALID"
  | "CART_EMPTY"
  | "NO_TRANSACTION_ID"
  | "PAYMENT_FAILED"
  | "NETWORK_ERROR"
  | "UNEXPECTED_ERROR"
  // ✅ เพิ่มสำหรับ checkout lifecycle
  | "ORDER_NOT_FOUND"
  | "NEGATIVE_TOTAL"
  | "MISSING_CUSTOMER_INFO"
  | "CHECKOUT_FAILED"; // ✅ เพิ่มใหม่

const defaultMessages: Record<CartErrorCode, string> = {
  INVALID_QUANTITY: "Quantity must be greater than zero.",
  MAX_QUANTITY_EXCEEDED: "Maximum quantity exceeded for this item.",
  ITEM_NOT_FOUND: "Item not found in cart.",
  OUT_OF_STOCK: "Item is out of stock.",
  CURRENCY_MISSING: "Currency information is missing.",
  COUPON_EXPIRED: "This coupon has expired.",
  COUPON_INVALID: "This coupon is invalid.",
  CART_EMPTY: "Your cart is empty.",
  NO_TRANSACTION_ID: "Payment did not return a valid transaction ID.",
  PAYMENT_FAILED: "Payment process failed.",
  NETWORK_ERROR: "Network error occurred during checkout.",
  UNEXPECTED_ERROR: "An unexpected error occurred.",
  ORDER_NOT_FOUND: "Order not found.",
  NEGATIVE_TOTAL: "Order total cannot be negative.",
  MISSING_CUSTOMER_INFO: "Customer information is incomplete.",
  CHECKOUT_FAILED: "Checkout process failed.", // ✅ เพิ่มข้อความ default
};

/**
 * ✅ CartError
 * Custom error class with standardized codes + messages.
 */
export class CartError extends Error {
  public readonly code: CartErrorCode;

  constructor(code: CartErrorCode, message?: string) {
    super(message ?? defaultMessages[code]);
    this.code = code;
    this.name = "CartError";
    Object.setPrototypeOf(this, CartError.prototype);

    // ✅ preserve stack trace for better debugging
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, CartError);
    }
  }

  /**
   * Convert error to JSON for logging or API responses.
   */
  toJSON() {
    return {
      code: this.code,
      message: this.message,
    };
  }

  /**
   * Human-readable string representation.
   */
  toString() {
    return `[${this.code}] ${this.message}`;
  }

  /**
   * Static helper: wrap unknown errors into CartError.
   */
  static from(
    err: unknown,
    fallback: CartErrorCode = "UNEXPECTED_ERROR"
  ): CartError {
    if (err instanceof CartError) return err;
    if (err instanceof Error) return new CartError(fallback, err.message);
    return new CartError(fallback, String(err));
  }
}
