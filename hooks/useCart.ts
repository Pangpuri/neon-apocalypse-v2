// lib/hooks/useCart.ts
import { useContext } from "react";
import { CartContext } from "@/context/CartContext";

/**
 * Custom hook to access the CartContext.
 * Ensures type-safe access to cart state and actions.
 * Throws an error if used outside of <CartProvider>.
 */
export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
};