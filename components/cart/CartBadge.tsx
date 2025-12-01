// components/cart/CartBadge.tsx
// Small badge showing item count in cart.

 "use client"; 
// Directive indicating this component runs on the client side.

import React from "react";

/**
 * @interface Props
 * @description Defines the expected props for the CartBadge component.
 */
type Props = {
  count: number; // The total number of items currently in the shopping cart.
};

/**
 * @function CartBadge
 * @description Renders a small, circular badge displaying the item count, typically used next to a cart icon.
 * It returns null if the item count is zero or less.
 * @param {Props} props The component props containing the item count.
 * @returns {JSX.Element | null} The badge element or null.
 */
const CartBadge: React.FC<Props> = ({ count }) => {
  // 1. **Conditional Rendering**
  // If the count is zero or negative, the badge is not displayed.
  if (count <= 0) return null;

  // 2. **Render Badge**
  return (
    <span
      // Applies styling using Tailwind CSS classes for visual appearance (cyan background, black text, rounded shape).
      className="cart-badge ml-1 bg-cyan-400 text-black font-bold px-2 py-0.5 rounded-full text-sm shadow-md"
      // Provides accessibility information for screen readers.
      aria-label={`Items in cart: ${count}`}
    >
      {count}
    </span>
  );
};

export default CartBadge;