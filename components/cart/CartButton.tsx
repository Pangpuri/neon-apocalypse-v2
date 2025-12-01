// components/cart/CartButton.tsx
// Main cart button with item count badge, self-contained popup trigger.

 "use client"; 
// Directive indicating this component runs on the client side (necessary for using hooks and state).

import React, { useState } from "react";
// Imports the custom hook to access cart state. // ✅ import with correct path
import { useCart } from "@/context/CartContext"; 
// Imports the component that displays the cart contents.
import CartPopup from "./CartPopup";

/**
 * @interface Props
 * @description Defines the expected props for the CartButton component.
 */
type Props = {
  onClick?: () => void; // An optional external function to execute on click. // ✅ optional external trigger
};

/**
 * @function CartButton
 * @description Renders the button to open the cart popup, including a dynamic badge for item count.
 * @param {Props} props The component props.
 * @returns {JSX.Element} The cart button and its associated popup.
 */
const CartButton: React.FC<Props> = ({ onClick }) => {
  // Destructures the total number of items from the cart context. // ✅ Use totalItems directly from context
  const { totalItems } = useCart(); 
  
  // State to control the visibility of the CartPopup.
  const [open, setOpen] = useState(false);

  /**
   * @function handleClick
   * @description Handles the button click event. Prioritizes the external onClick handler 
   * if provided; otherwise, toggles the local 'open' state.
   */
  const handleClick = () => {
    if (onClick) {
      onClick(); // ✅ Call external handler if available
    } else {
      setOpen(!open); // ✅ Toggle open/close popup with a single button
    }
  };

  return (
    // Relative container to position the absolute CartPopup correctly.
    <div className="relative">
      {/* The main button element. */}
      <button
        className="cart-button flex items-center gap-2 px-3 py-2 border border-cyan-400 rounded-md hover:bg-cyan-900 transition"
        onClick={handleClick}
        aria-label="Toggle shopping cart"
      >
        🛒 Cart
        {/* Conditional Badge Rendering: Only show the badge if totalItems is greater than 0. */}
        {totalItems > 0 && (
          <span className="cart-badge ml-1 bg-cyan-400 text-black font-bold px-2 py-0.5 rounded-full text-sm">
            {totalItems}
          </span>
        )}
      </button>

      {/* CartPopup Component */}
      {/* ✅ CartPopup displays when open = true */}
      <CartPopup 
        isOpen={open} 
        onClose={() => setOpen(false)} // Function to close the popup, passed to the modal/popup itself.
      />
    </div>
  );
};

export default CartButton;