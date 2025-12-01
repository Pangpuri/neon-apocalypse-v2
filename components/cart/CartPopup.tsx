// components/cart/CartPopup.tsx
// A modal/popup component that displays the cart contents, summary, and actions.

 "use client"; 
// Directive indicating this component runs on the client side.

import React, { useState } from "react";
// Imports the custom hook to access cart state and functions.
import { useCart } from "@/context/CartContext"; 
// Imports the router hook for programmatic navigation. // ✅ Use router for redirect
import { useRouter } from "next/navigation"; 
// Imports the specific CSS module for styling the popup.
import "@/styles/CartPopup.css";

/**
 * @interface Props
 * @description Defines the expected props for the CartPopup component.
 */
type Props = {
  isOpen: boolean; // Controls the visibility of the popup.
  onClose: () => void; // Function to call when the popup should be closed (e.g., clicking overlay or close button).
};

/**
 * @function CartPopup
 * @description Renders a sliding cart panel with item list, quantity controls, total summary, and checkout actions.
 * @param {Props} props The component props.
 * @returns {JSX.Element | null} The cart popup UI or null if closed.
 */
const CartPopup: React.FC<Props> = ({ isOpen, onClose }) => {
  // Destructures cart state and functions from the context hook.
  const {
    items,
    totalItems,
    totalPrice,
    updateQuantity,
    removeItem,
    clear,
    lastError,
    hasItems,
  } = useCart();

  // State to manage the closing animation (prevents instant disappearance).
  const [closing, setClosing] = useState(false);
  // Initializes the Next.js router.
  const router = useRouter(); // ✅

  /**
   * @function handleClose
   * @description Initiates the closing animation sequence.
   */
  const handleClose = () => {
    setClosing(true); // Start the closing animation state.
    // Use a timeout that matches the CSS transition duration (e.g., 400ms) before truly closing.
    setTimeout(() => {
      onClose(); // Call the external handler to update the parent state (set isOpen=false).
      setClosing(false); // Reset the closing state.
    }, 400);
  };

  // 1. **Early Exit (No Render)**
  // Prevents rendering the popup elements if it's not open and not currently in the closing animation phase.
  if (!isOpen && !closing) return null;

  // 2. **Component Rendering**
  return (
    <>
      {/* Overlay (Darkens background and closes the popup on click) */}
      <div className="cart-popup-overlay" onClick={handleClose} />

      {/* Panel (The main content container) */}
      {/* Dynamically adds the 'close' class to trigger the exit animation if 'closing' is true. */}
      <div className={`cart-popup ${closing ? "close" : "open"}`}>
  {/* Header (fixed at top inside popup) */}
  <div className="cart-popup-header">
    <h2>Your Cart</h2>
    <button
      type="button"
      className="cart-popup-close"
      onClick={handleClose}
      aria-label="Close cart"
    >
      ✖
    </button>
  </div>

  {/* Items (scrollable area) */}
  <div className="cart-items">
    {!hasItems ? (
      <p className="cart-empty">No items yet</p>
    ) : (
      <ul>
        {items.map((item) => (
          <li key={item.sku} className="cart-item-row">
            {item.image && (
              <img src={item.image} alt={item.name} className="cart-item-thumb" />
            )}
            <div className="cart-item-info">
              <span className="cart-item-name">{item.name}</span>
              <span className="cart-item-price">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
              <span className="cart-item-qty">Qty: {item.quantity}</span>
            </div>
            <div className="cart-item-actions">
              <button onClick={() => updateQuantity(item.sku, item.quantity + 1)}>+</button>
              <button
                onClick={() => updateQuantity(item.sku, item.quantity - 1)}
                disabled={item.quantity <= 1}
              >
                -
              </button>
              <button onClick={() => removeItem(item.sku)}>Remove</button>
            </div>
          </li>
        ))}
      </ul>
    )}
  </div>

  {/* Footer (fixed at bottom inside popup) */}
  <div className="cart-footer">
    <div className="cart-summary">
      <div className="cart-summary-title">
        Total ({totalItems} {totalItems === 1 ? "item" : "items"})
      </div>
      <div className="cart-summary-total">${totalPrice.toFixed(2)}</div>
    </div>

    {lastError && (
      <div className="cart-error" role="alert">
        ⚠ {lastError.message}
      </div>
    )}

    <div className="cart-actions">
      <button
        type="button"
        className="cart-btn-clear"
        onClick={clear}
        disabled={!hasItems}
      >
        Clear Cart
      </button>
      <button
        type="button"
        className="cart-btn-checkout"
        onClick={() => router.push("/checkout")}
        disabled={!hasItems}
      >
        Checkout
      </button>
    </div>
  </div>
</div>

    </>
  );
};

export default CartPopup;