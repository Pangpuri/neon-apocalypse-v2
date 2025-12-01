// components/checkout/CheckoutForm.tsx
// Checkout form for customer details + trigger payment via PaymentProcessor.

"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { PaymentProcessor } from "@/lib/payment/PaymentProcessor";
import type { PaymentMethod, PaymentResult } from "@/lib/types/payment";

const CheckoutForm: React.FC = () => {
  const { items, summary } = useCart();

  // Local state for customer info
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [method, setMethod] = useState<PaymentMethod>("stripe"); // default method
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      alert("Cart is empty.");
      return;
    }

    setLoading(true);

    try {
      const result: PaymentResult = await PaymentProcessor.process({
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

      if (result.status === "success") {
        alert(`✅ Payment successful! Transaction ID: ${result.transactionId}`);
        console.log("Checkout data:", { name, email, address, result });
      } else if (result.status === "requires_action") {
        alert(`⚠️ Action required: ${result.message}`);
      } else {
        alert(`❌ Payment failed: ${result.message}`);
      }
    } catch (err) {
      alert(`Unexpected error: ${(err as Error).message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <h2>Checkout</h2>

      <label>
        Name
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </label>

      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </label>

      <label>
        Address
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />
      </label>

      <label>
        Payment Method
        <select value={method} onChange={(e) => setMethod(e.target.value as PaymentMethod)}>
          <option value="stripe">Stripe</option>
          <option value="paypal">PayPal</option>
          <option value="promptpay">PromptPay</option>
          <option value="creditcard">Credit Card</option>
          <option value="banktransfer">Bank Transfer</option>
          <option value="cash">Cash</option>
        </select>
      </label>

      <button type="submit" disabled={loading}>
        {loading ? "Processing..." : "Confirm Checkout"}
      </button>
    </form>
  );
};

export default CheckoutForm;