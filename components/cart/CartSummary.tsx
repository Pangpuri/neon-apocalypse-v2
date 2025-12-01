// components/cart/CartSummary.tsx
// Displays subtotal, discount, tax, and total from CartProvider.

"use client";

import React from "react";
// Imports the custom hook to access cart state, including the calculated summary data.
import { useCart } from "@/context";

/**
 * @function CartSummary
 * @description Renders a detailed financial summary of the current shopping cart contents.
 * @returns {JSX.Element} The cart summary panel.
 */
const CartSummary: React.FC = () => {
  // Destructures the necessary calculated values from the cart context.
  const { summary, currency, totalItems, totalPrice } = useCart();

  return (
    <div className="cart-summary bg-gray-800 text-cyan-100 rounded-md p-4 shadow-md">
      {/* Summary Header */}
      <h3 className="cart-summary-title text-lg font-bold text-cyan-400 mb-3">
        Order Summary
      </h3>
      
      {/* Summary Line Items */}
      <ul className="cart-summary-list space-y-2">
        {/* Subtotal */}
        <li className="flex justify-between">
          <span>Subtotal:</span>
          <span>
            {/* Display subtotal (sum of all item prices * quantities before adjustments) */}
            {summary.subtotal.toFixed(2)} {currency}
          </span>
        </li>
        {/* Discount */}
        <li className="flex justify-between">
          <span>Discount:</span>
          {/* Displays discount amount (negative value for visual emphasis) */}
          <span className="text-green-400">
            -{summary.discount.toFixed(2)} {currency}
          </span>
        </li>
        {/* Tax */}
        <li className="flex justify-between">
          <span>Tax:</span>
          <span>
            {/* Displays calculated tax amount */}
            {summary.tax.toFixed(2)} {currency}
          </span>
        </li>
        
        {/* Final Total */}
        <li className="cart-summary-total flex justify-between border-t border-cyan-600 pt-2 mt-2">
          <strong>Total:</strong>
          <strong className="text-cyan-300">
            {/* Displays the final total price (subtotal - discount + tax) */}
            {totalPrice.toFixed(2)} {currency}
          </strong>
        </li>
      </ul>
      
      {/* Item Count */}
      <p className="cart-summary-qty mt-3 text-sm text-gray-400">
        Items: <strong className="text-cyan-200">{totalItems}</strong>
      </p>
    </div>
  );
};

export default CartSummary;