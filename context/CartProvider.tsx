// @/context/CartProvider.tsx
"use client";

import React, { useEffect, useMemo, useState } from "react";
// Imports the core business logic components: CartEngine for state manipulation, 
// LocalStorageCartAdapter for persistence.
import { CartEngine, LocalStorageCartAdapter } from "@/lib/cart/CartEngine";
// Imports the engine for handling the multi-step checkout process (order creation, payment confirmation).
import { CheckoutEngine } from "@/lib/cart/CheckoutEngine";
// Imports the custom event system for decoupled communication between engines and provider.
import { CartEventBus, CartEvent } from "@/lib/cart/CartEvents";
// Imports core data types.
import type { CartItem, CartSummary, Coupon } from "@/lib/types/cart";
import type { SupportedCurrency } from "@/lib/pricing/PriceCalculator";
// Imports the context object and value types.
import { CartContext } from "@/context/CartContext";
import type { CartContextValue, CheckoutResult } from "@/context/CartContextValue";
// Imports the custom error class.
import { CartError } from "@/lib/cart/CartError";
import type { Product } from "@/data/products";

/**
 * @function CartProvider
 * @description Initializes the CartEngine and CheckoutEngine, manages React state 
 * synchronized with the engines via the EventBus, and provides the context value 
 * to the rest of the application.
 * @param {object} props The component props.
 * @param {React.ReactNode} props.children The wrapped application components.
 * @param {SupportedCurrency} [props.defaultCurrency='USD'] The initial currency to use.
 * @returns {JSX.Element} The Context Provider component.
 */
export const CartProvider: React.FC<{
  children: React.ReactNode;
  defaultCurrency?: SupportedCurrency;
}> = ({ children, defaultCurrency = "USD" }) => {

  // 1. **Core Engines Initialization (useMemo for Stability)**
  
  // Initialize the central EventBus.
  const eventBus = useMemo(() => new CartEventBus(), []);
  
  // Initialize the CartEngine with the event bus and configuration (currency, storage adapter).
  const cartEngine = useMemo(
    () =>
      new CartEngine(eventBus, {
        currency: defaultCurrency,
        storageAdapter: new LocalStorageCartAdapter(),
      }),
    [eventBus, defaultCurrency]
  );
  
  // Initialize the CheckoutEngine.
  const checkoutEngine = useMemo(() => new CheckoutEngine(eventBus), [eventBus]);

  // 2. **React State Management (Mirrors Engine State)**
  
  const [items, setItems] = useState<CartItem[]>([]);
  const [summary, setSummary] = useState<CartSummary>(cartEngine.getSummary());
  const [currency, setCurrency] = useState<SupportedCurrency>(cartEngine.getCurrency());
  const [coupon, setCoupon] = useState<Coupon | null>(cartEngine.getCoupon());

  // 3. **UI State**
  
  // Flag indicating if a checkout process is currently running.
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  // Stores the last error received from the cart/checkout process.
  const [lastError, setLastError] = useState<CartError | null>(null);

  // 4. **Derived Values**
  
  const totalItems = summary.totalQuantity;
  // Final total price. Defaults to 0 if the cart is empty.
  const totalPrice = totalItems > 0 ? summary.total : 0; // ✅ default to 0
  const hasItems = totalItems > 0;

  // 5. **Event Subscription and Synchronization (useEffect)**
  
  useEffect(() => {
    // Load persisted data (from localStorage) into the CartEngine on mount.
    cartEngine.load();

    // ✅ Sync React state immediately after loading from storage
    setItems(cartEngine.getItems());
    setSummary(cartEngine.getSummary());

    // Subscribe to the EventBus to receive updates whenever the CartEngine modifies its internal state.
    const unsub = eventBus.subscribe((e: CartEvent) => {
      switch (e.type) {
        case "cart/changed":
          // Update state for items and summary after any cart modification (add, remove, update).
          setItems(e.payload.items);
          setSummary(e.payload.summary);
          break;
        case "cart/currencyChanged":
          setCurrency(e.payload.currency);
          break;
        case "cart/couponApplied":
          setCoupon(e.payload.coupon);
          break;
        case "cart/couponRemoved":
          setCoupon(null);
          break;
        case "cart/error":
          setLastError(e.payload.error);
          break;
      }
    });
    
    // Cleanup function: Unsubscribe from the EventBus when the component unmounts.
    return () => unsub();
  }, [cartEngine, eventBus]); // Dependencies: ensure using correct engine and bus instance.

  // 6. **Checkout Flow Implementation**
  
  /**
   * @function checkout
   * @description Handles the end-to-end checkout process: Order creation and payment confirmation.
   * @param {object} customer Customer details for the order.
   * @returns {Promise<CheckoutResult>} Order and transaction IDs on success.
   * @throws {CartError} If the process fails.
   */
  const checkout = async (
    customer: { name: string; email: string; address: string }
  ): Promise<CheckoutResult> => {
    setIsCheckingOut(true);
    setLastError(null);

    try {
      // Step 1: Create the immutable order snapshot from the current cart state.
      const order = checkoutEngine.createOrder(
        {
          items: cartEngine.getItems(),
          summary: cartEngine.getSummary(),
          currency: cartEngine.getCurrency(),
          coupon: cartEngine.getCoupon(),
        },
        customer
      );

      // Step 2: Simulate/Call the payment confirmation service using the order ID.
      const paymentResult = await checkoutEngine.confirmPayment(order.id);

      // Validation: Check if a transaction ID was successfully received.
      if (!paymentResult.transactionId) {
        throw new CartError("NO_TRANSACTION_ID");
      }

      // Success: Return results.
      return { id: order.id, transactionId: paymentResult.transactionId };
      
    } catch (err) {
      // Error handling: Wrap the error and update state.
      const error = CartError.from(err, "CHECKOUT_FAILED");
      setLastError(error);
      throw error; 
    } finally {
      // Cleanup: Reset loading state regardless of outcome.
      setIsCheckingOut(false);
    }
  };

  // 7. **Context Value Construction**
  
  // The final object provided to components via context.
  const value: CartContextValue = {
    // State properties (mirrors from React state)
    items,
    summary,
    currency,
    coupon,
    // Derived properties
    totalItems,
    totalPrice,
    hasItems,
    // UI/Error properties
    isCheckingOut,
    lastError,

    // ---------- Operations (Delegate calls to the CartEngine) ----------
    // Operations rely on the EventBus to update the React state above.
    addItem: (product: Product) =>
      cartEngine.addItem({ ...product, sku: product.id, quantity: 1 }),
    removeItem: (sku) => cartEngine.removeItem(sku),
    updateQuantity: (sku, quantity) => cartEngine.updateQuantity(sku, quantity),
    applyCoupon: (c) => cartEngine.applyCoupon(c),
    removeCoupon: () => cartEngine.removeCoupon(),
    changeCurrency: (c) => cartEngine.changeCurrency(c),
    clear: () => cartEngine.clear(),
    // Checkout function
    checkout,
    // Direct link to the event bus instance
    eventBus,
  };

  // 8. **Render Provider**
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};