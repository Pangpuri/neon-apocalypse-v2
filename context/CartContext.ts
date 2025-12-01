// context/CartContext.ts
// React Context for Cart system: provides state + operations via CartProvider.

import { createContext, useContext } from "react";
// Imports types for the cart item structure, the financial summary, and the coupon object.
import type { CartItem, CartSummary, Coupon } from "@/lib/types/cart";
// Imports the type for supported currency codes.
import type { SupportedCurrency } from "@/lib/pricing/PriceCalculator";
// Imports the event bus class used for broadcasting cart changes.
import { CartEventBus } from "@/lib/cart/CartEvents";
// Imports the Product type (from the data source) for the addItem function.
import type { Product } from "@/data/products";
// Imports the custom CartError class for error handling.
import { CartError } from "@/lib/cart/CartError";

/**
 * @typedef {object} CheckoutResult
 * @description Type for the successful result returned after a checkout operation.
 * // ✅ Type for checkout result
 */
export type CheckoutResult = {
  id: string; // The generated order ID.
  transactionId: string; // The transaction ID from the payment process.
};

/**
 * @typedef {object} CartContextValue
 * @description The structure of the object provided by the CartContext.
 * Includes core state, calculated values, operations, and the event bus.
 * // ✅ Value type that CartContext will provide to consumers
 * // Includes derived values and error/loading state
 */
export type CartContextValue = {
  // ---------- Core state ----------
  items: CartItem[]; // The array of items currently in the cart.
  summary: CartSummary; // The financial breakdown (subtotal, tax, discount).
  currency: SupportedCurrency; // The currently selected currency.
  coupon: Coupon | null; // The currently applied coupon, or null.

  // ---------- Derived values ----------
  totalItems: number; // The total number of unique and non-unique items (sum of quantities).
  totalPrice: number; // The final calculated price (after tax/discount).
  hasItems: boolean; // Boolean flag: true if items array is not empty.

  // ---------- UI state ----------
  isCheckingOut: boolean; // Flag to indicate if the checkout process is running (loading state).
  lastError: CartError | null; // Stores the last encountered error, if any.

  // ---------- Core operations ----------
  addItem: (product: Product) => void; // Function to add a product to the cart. // ✅ Accepts Product directly
  removeItem: (sku: string) => void; // Function to remove an item by its SKU.
  updateQuantity: (sku: string, quantity: number) => void; // Function to set a specific quantity for an item.

  // ---------- Coupon & Currency ----------
  applyCoupon: (coupon: Coupon) => void; // Function to apply a coupon object.
  removeCoupon: () => void; // Function to remove the currently applied coupon.
  changeCurrency: (currency: SupportedCurrency) => void; // Function to update the cart currency.

  // ---------- Cart lifecycle ----------
  clear: () => void; // Function to empty the cart completely.
  checkout: (
    customer: { name: string; email: string; address: string }
  ) => Promise<CheckoutResult>; // Function to finalize the purchase.

  // ---------- Event bus ----------
  eventBus: CartEventBus; // The event emitter for subscription by handlers/analytics.
};

/**
 * @constant CartContext
 * @description Creates the React Context object with an initial value of undefined.
 * // ✅ CartContext
 * // Used with CartProvider to allow consumers access to cart state and operations
 */
export const CartContext = createContext<CartContextValue | undefined>(undefined);

/**
 * @function useCart
 * @description A custom hook that consumes the CartContext.
 * It provides a convenient way to access the cart state and throws an error if used outside of its Provider.
 * // ✅ Hook for using CartContext
 * // Will throw an error if used outside CartProvider
 * @returns {CartContextValue} The cart context value.
 * @throws {Error} If used outside CartProvider.
 */
export const useCart = (): CartContextValue => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};