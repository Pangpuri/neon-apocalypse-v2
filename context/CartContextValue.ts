// @/context/CartContextValue.ts
// Centralized type definition for CartContextValue
// Used alongside CartProvider and CartContext

import type { CartItem, CartSummary, Coupon } from "@/lib/types/cart";
import type { SupportedCurrency } from "@/lib/pricing/PriceCalculator";
import { CartEventBus } from "@/lib/cart/CartEvents";
import type { Product } from "@/data/products";
import { CartError } from "@/lib/cart/CartError";

/**
 * @typedef {object} CheckoutResult
 * @description Type for the successful result returned after a checkout operation.
 */
export type CheckoutResult = {
  id: string; // The generated order ID.
  transactionId: string; // The transaction ID from the payment process.
};

/**
 * @typedef {object} CartContextValue
 * @description The structure of the object provided by the CartContext.
 * Includes core state, calculated values, operations, and the event bus.
 */
export type CartContextValue = {
  // ---------- Core state ----------
  /** All products currently in the cart. */ 
  items: CartItem[];
  /** Financial summary (subtotal, discount, tax, shipping, total). */ 
  summary: CartSummary;
  /** The currently active currency. */ 
  currency: SupportedCurrency;
  /** The currently applied coupon (if any). */ 
  coupon: Coupon | null;

  // ---------- Derived values ----------
  /** Total number of items including quantity summation. */ 
  totalItems: number;
  /** The final calculated total price. */ 
  totalPrice: number; // 🔥 FIXED: Added missing totalPrice property
  /** Boolean flag: true if the cart contains any items. */ 
  hasItems: boolean;

  // ---------- UI state ----------
  /** Flag indicating if the checkout process is currently running. */ 
  isCheckingOut: boolean;
  /** The latest error from cart/checkout operations. */ 
  lastError: CartError | null;

  // ---------- Core operations ----------
  /** Adds a new product to the cart. */ 
  addItem: (product: Product) => void;
  /** Removes an item from the cart by its SKU. */ 
  removeItem: (sku: string) => void;
  /** Updates the quantity of a specific item. */ 
  updateQuantity: (sku: string, quantity: number) => void;

  // ---------- Coupon & Currency ----------
  /** Applies a coupon code. */ 
  applyCoupon: (coupon: Coupon) => void;
  /** Removes the active coupon. */ 
  removeCoupon: () => void;
  /** Changes the cart's currency. */ 
  changeCurrency: (currency: SupportedCurrency) => void;

  // ---------- Cart lifecycle ----------
  /** Clears all items and resets the cart state. */ 
  clear: () => void;
  /** Initiates the checkout process. */ 
  checkout: (
    customer: { name: string; email: string; address: string }
  ) => Promise<CheckoutResult>;

  // ---------- Event bus ----------
  /** The publish/subscribe system for CartEvent logging and handling. */ 
  eventBus: CartEventBus;
};