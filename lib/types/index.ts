// lib/types/index.ts
// Centralized export file for all type definitions.
// Customers can import from "@/lib/types" instead of individual files.

export * from "./cart";       // CartItem, CartSummary, AddableItem
export * from "./payment";    // PaymentMethod, PaymentResult
// ✅ Add more type exports here as needed
// e.g. export * from "./user";
//      export * from "./order";