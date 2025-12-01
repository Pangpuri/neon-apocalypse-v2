"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ReceiptModal from "@/components/checkout/ReceiptModal";
import "@/styles/payment.css";

interface CartItem {
  sku: string;
  name: string;
  quantity: number;
  price: number;
}

export default function PaymentPage() {
  const params = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);

  // -----------------------------
  // Retrieve Order Data (safe parse + fallback)
  // -----------------------------
  const orderId = params.get("orderId") || "ORD-001";
  const transactionId = params.get("transactionId") || "TX-001";
  const total = params.get("total") || "0.00";
  const currency = params.get("currency") || "USD";
  const name = params.get("name") || "Guest";
  const email = params.get("email") || "-";
  const address = params.get("address") || "-";

  let items: CartItem[] = [];
  try {
    items = JSON.parse(params.get("items") || "[]");
  } catch {
    items = [];
  }

  // -----------------------------
  // Payment API Handler
  // -----------------------------
  const handlePayment = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId,
          items,
          total,
          currency,
          customer: { name, email, address },
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setShowReceipt(true);
      } else {
        alert("Payment failed: " + data.error);
      }
    } catch {
      alert("API connection error");
    }
    setLoading(false);
  };

  // -----------------------------
  // Render UI
  // -----------------------------
  return (
    <main className="payment-page neon-bg">
      <div className="payment-bg" />

      <div className="payment-box neon-card">
        <h1 className="payment-title">💳 Payment</h1>

        {!success ? (
          <>
            <div className="receipt-preview neon-card">
              <h2 className="receipt-title">🧾 Receipt Preview</h2>
              <ul className="receipt-items">
                {items.map((item) => (
                  <li key={item.sku}>
                    {item.name} × {item.quantity} —{" "}
                    {(item.price * item.quantity).toFixed(2)} {currency}
                  </li>
                ))}
              </ul>
              <p className="receipt-total">
                Total: {total} {currency}
              </p>

              <div className="receipt-customer">
                <p>👤 {name}</p>
                <p>📧 {email}</p>
                <p>🏠 {address}</p>
              </div>
            </div>

            <button
              onClick={handlePayment}
              disabled={loading}
              className="payment-btn neon-btn"
            >
              {loading ? "Processing..." : "Confirm Payment"}
            </button>
          </>
        ) : (
          <>
            <h2 className="payment-success">✅ Order Successful</h2>
            <p className="payment-text">
              Check your email for the order confirmation.
            </p>
            <Link href="/products" className="payment-btn neon-btn">
              Go back to products
            </Link>
          </>
        )}
      </div>

      <ReceiptModal
        isOpen={showReceipt}
        onClose={() => setShowReceipt(false)}
        orderId={orderId}
        transactionId={transactionId}
        customer={{ name, email, address }}
        summary={{ total: Number(total), currency }}
      />
    </main>
  );
}
