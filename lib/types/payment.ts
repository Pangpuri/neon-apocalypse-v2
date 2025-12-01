// lib/types/payment.ts
// Type definitions for payment methods and results.
// Provides a unified format for CartEngine and PaymentProcessor integration.

export type PaymentMethod =
  | "stripe"
  | "paypal"
  | "promptpay"
  | "creditcard"
  | "banktransfer"
  | "cash"; // extensible: customers can add more methods

export interface PaymentResult {
  status: "success" | "requires_action" | "fail";
  transactionId?: string; // present if success
  message?: string;       // human-readable message
}

// ✅ Example usage in CartEngine:
// const result: PaymentResult = await PaymentProcessor.process({
//   method: "stripe",
//   amount: 100,
//   currency: "USD",
//   items: [{ sku: "p1:default", name: "Product 1", quantity: 2, price: 50 }]
// });
//
// if (result.status === "success") {
//   console.log("Transaction confirmed:", result.transactionId);
// }