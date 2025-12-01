"use client";

// components/checkout/CheckoutButton.tsx
// Checkout button: triggers CartEngine.checkout via CartProvider + PaymentProcessor
// Redirects to PaymentPage with receipt preview data.

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { PaymentProcessor } from "@/lib/payment/PaymentProcessor";
import type { PaymentResult, PaymentMethod } from "@/lib/types/payment";

interface CheckoutButtonProps {
  onSuccess?: (orderId: string, transactionId: string) => void;
}

const CheckoutButton: React.FC<CheckoutButtonProps> = ({ onSuccess }) => {
  const router = useRouter();
  const { checkout, summary, items } = useCart();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [method, setMethod] = useState<PaymentMethod>("stripe"); // default payment method

  const handleCheckout = async () => {
    if (items.length === 0) {
      setStatus("Cart is empty.");
      return;
    }
    setLoading(true);
    setStatus(null);

    try {
      // ✅ Step 1: Process payment via PaymentProcessor (mock)
      const paymentResult: PaymentResult = await PaymentProcessor.process({
        method,
        amount: summary.total,
        currency: summary.currency,
        items: items.map((i) => ({
          sku: i.sku,
          name: i.name,
          quantity: i.quantity,
          price: i.price,
        })),
      });

      if (paymentResult.status === "success") {
        // ✅ Step 2: Finalize order in CartProvider
        const order = await checkout({
          name: "Guest User",
          email: "guest@example.com",
          address: "N/A",
        });

        if (order && onSuccess) {
          onSuccess(order.id, paymentResult.transactionId ?? "");
        }

        // ✅ Step 3: Redirect ไปหน้า Payment พร้อมข้อมูลใบเสร็จ
        const query = new URLSearchParams({
          orderId: order?.id ?? "",
          transactionId: paymentResult.transactionId ?? "",
          total: summary.total.toString(),
          currency: summary.currency,
          items: JSON.stringify(
            items.map((i) => ({
              sku: i.sku,
              name: i.name,
              quantity: i.quantity,
              price: i.price,
            }))
          ),
        });

        router.push(`/payment?${query.toString()}`);
      } else if (paymentResult.status === "requires_action") {
        setStatus(`⚠️ Action required: ${paymentResult.message}`);
      } else {
        setStatus(`❌ Payment failed: ${paymentResult.message}`);
      }
    } catch (err) {
      setStatus("Checkout failed: " + (err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-button-wrapper">
      {/* Payment method selector */}
      <select
        className="payment-method-select mb-2 border rounded px-2 py-1"
        value={method}
        onChange={(e) => setMethod(e.target.value as PaymentMethod)}
      >
        <option value="stripe">Stripe</option>
        <option value="paypal">PayPal</option>
        <option value="promptpay">PromptPay</option>
        <option value="creditcard">Credit Card</option>
        <option value="banktransfer">Bank Transfer</option>
        <option value="cash">Cash</option>
      </select>

      <button
        className="checkout-button bg-green-600 text-white px-4 py-2 rounded"
        onClick={handleCheckout}
        disabled={loading || items.length === 0}
      >
        {loading ? "Processing..." : `Checkout (${summary.total.toFixed(2)} ${summary.currency})`}
      </button>

      {status && (
        <p className="checkout-status mt-2 text-sm text-gray-700">{status}</p>
      )}
    </div>
  );
};

export default CheckoutButton;
