// app/payment/layout.tsx

import React, { Suspense } from "react";
import "@/styles/payment.css";

/**
 * @function PaymentLayout
 * @description The root layout component for the /payment path.
 * It provides the basic structure and full-screen centering styles for the payment content.
 */
export default function PaymentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="payment-layout bg-black text-white min-h-screen flex flex-col items-center justify-center">
      {/* ✅ Wrap children in Suspense */}
      <Suspense fallback={<div>Loading payment...</div>}>
        {children}
      </Suspense>
    </section>
  );
}
