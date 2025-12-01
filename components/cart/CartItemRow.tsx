// components/cart/CartItemRow.tsx
// Row component for a single cart item with + / - / remove logic.

 "use client"; 
// Directive indicating this component runs on the client side (necessary for using hooks and state).

import React from "react";
// Imports the type definition for a single item in the cart.
import type { CartItem } from "@/lib/types/cart";
// Imports the custom hook to access cart modification functions.
import { useCart } from "@/context";

/**
 * @interface Props
 * @description Defines the expected props for the CartItemRow component.
 */
type Props = {
  item: CartItem; // The specific cart item object to display and control.
};

/**
 * @function CartItemRow
 * @description Renders a single row item in the shopping cart popup, including item details and quantity controls.
 * @param {Props} props The component props containing the cart item.
 * @returns {JSX.Element} The cart item row element.
 */
const CartItemRow: React.FC<Props> = ({ item }) => {
  // Destructures cart manipulation functions from the context.
  const { updateQuantity, removeItem } = useCart();

  // 1. **Event Handlers**
  
  /**
   * @function handleIncrease
   * @description Increases the item's quantity by 1.
   */
  const handleIncrease = () => {
    updateQuantity(item.sku, item.quantity + 1);
  };

  /**
   * @function handleDecrease
   * @description Decreases the item's quantity by 1. 
   * If the current quantity is 1, it removes the item instead of setting quantity to 0.
   */
  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.sku, item.quantity - 1);
    } else {
      removeItem(item.sku); // Remove the item if quantity hits zero.
    }
  };

  /**
   * @function handleRemove
   * @description Removes the item from the cart regardless of its quantity.
   */
  const handleRemove = () => {
    removeItem(item.sku);
  };

  // 2. **Component Rendering**
  
  return (
    <div className="cart-item-row flex items-center justify-between border-b border-cyan-700 py-2">
      {/* Item Info (Image, Name, Subtotal) */}
      <div className="cart-item-info flex items-center gap-3">
        {/* Conditionally renders the image if the item has one */}
        {item.image && (
          <img
            src={item.image}
            alt={item.name}
            className="w-12 h-12 object-cover rounded-md shadow-md"
          />
        )}
        <div className="flex flex-col">
          <span className="cart-item-name font-semibold text-cyan-300">{item.name}</span>
          <span className="cart-item-price text-sm text-gray-400">
            {/* Calculates and displays the subtotal for this item. */}
            ${(item.price * item.quantity).toFixed(2)}
          </span>
        </div>
      </div>

      {/* Item Actions (Quantity Controls and Remove Button) */}
      <div className="cart-item-actions flex items-center gap-2">
        {/* Decrease Button */}
        <button
          className="cart-btn cart-btn-decrease px-2 py-1 bg-cyan-900 text-cyan-300 rounded hover:bg-cyan-800 transition"
          onClick={handleDecrease}
          aria-label={`Decrease quantity of ${item.name}`}
        >
          −
        </button>
        {/* Quantity Display */}
        <span className="cart-item-qty w-6 text-center font-bold text-cyan-200">
          {item.quantity}
        </span>
        {/* Increase Button */}
        <button
          className="cart-btn cart-btn-increase px-2 py-1 bg-cyan-900 text-cyan-300 rounded hover:bg-cyan-800 transition"
          onClick={handleIncrease}
          aria-label={`Increase quantity of ${item.name}`}
        >
          +
        </button>
        {/* Remove Button */}
        <button
          className="cart-btn cart-btn-remove px-2 py-1 bg-red-700 text-white rounded hover:bg-red-600 transition"
          onClick={handleRemove}
          aria-label={`Remove ${item.name} from cart`}
        >
          ✖
        </button>
      </div>
    </div>
  );
};

export default CartItemRow;