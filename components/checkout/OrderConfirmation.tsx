// components/checkout/OrderConfirmation.tsx
"use client";

// Displays order confirmation details after successful checkout.
// Includes orderId, transactionId, customer info, and summary.

import React from "react";
import "@/styles/receipt.css"; // Imports specific styles for the receipt look.

/**
 * @interface OrderConfirmationProps
 * @description Defines the data required to display the confirmation receipt.
 */
interface OrderConfirmationProps {
  orderId: string; // Unique identifier for the order.
  transactionId: string; // Identifier for the payment transaction.
  customer?: { // Optional customer details for verification.
    name: string;
    email: string;
    address: string;
  };
  summary?: { // Optional financial summary of the purchase.
    total: number;
    currency: string;
  };
}

/**
 * @function OrderConfirmation
 * @description Renders a stylized receipt showing key details of a successful transaction.
 * @param {OrderConfirmationProps} props The component props.
 * @returns {JSX.Element} The confirmation receipt UI.
 */
const OrderConfirmation: React.FC<OrderConfirmationProps> = ({
  orderId,
  transactionId,
  customer,
  summary,
}) => {
  return (
    <div className="order-confirmation p-6 rounded-lg neon-box">
      {/* Receipt Title */}
      <h2
        // ✅ Uses id="receipt-title" to link with the aria-labelledby attribute of a modal container (ReceiptModal) for accessibility.
        id="receipt-title" 
        className="text-2xl font-bold mb-4 neon-text-green"
      >
        Order Confirmed ✅
      </h2>

      <p className="mb-2 text-gray-200">
        Thank you for your purchase! Your order has been placed successfully.
      </p>

      {/* Core Transaction Details */}
      <dl className="mt-4 space-y-2">
        <div>
          <dt className="font-semibold text-pink-400">Order ID:</dt>
          <dd className="text-gray-100">{orderId}</dd>
        </div>
        <div>
          <dt className="font-semibold text-pink-400">Transaction ID:</dt>
          <dd className="text-gray-100">{transactionId}</dd>
        </div>
        {/* Total Paid (Conditionally displayed if summary data is provided) */}
        {summary && (
          <div>
            <dt className="font-semibold text-pink-400">Total Paid:</dt>
            <dd className="text-gray-100">
              {/* Formats the total amount to two decimal places */}
              {Number(summary.total).toFixed(2)} {summary.currency}
            </dd>
          </div>
        )}
      </dl>

      {/* Customer Information (Conditionally displayed if customer data is provided) */}
      {customer && (
        <dl className="mt-4 space-y-1">
          <div>
            <dt className="font-semibold text-pink-400">Customer:</dt>
            <dd className="text-gray-100">{customer.name}</dd>
          </div>
          <div>
            <dt className="font-semibold text-pink-400">Email:</dt>
            <dd className="text-gray-100">{customer.email}</dd>
          </div>
          <div>
            <dt className="font-semibold text-pink-400">Address:</dt>
            <dd className="text-gray-100">{customer.address}</dd>
          </div>
        </dl>
      )}

      {/* Footer Message */}
      <div className="mt-6">
        <p className="text-sm text-gray-400">
          You can track your order status in the dashboard.
        </p>
      </div>
    </div>
  );
};

export default OrderConfirmation;