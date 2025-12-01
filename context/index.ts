// src/context/index.ts
// Barrel file for re-export CartProvider and CartContext utilities

export { CartProvider } from "./CartProvider";
export { CartContext, useCart } from "./CartContext";

// ✅ optional: re-export types  "@/context"
export type { CartContextValue, CheckoutResult } from "./CartContext";