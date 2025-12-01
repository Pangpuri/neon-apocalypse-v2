 "use client"; 
// Directive indicating this component contains client-side logic (due to the use of CartProvider and interactive components).

// Imports the CartProvider component to manage the global cart state.
import { CartProvider } from "@/context/CartProvider";
// Imports the button component that triggers the cart pop-up.
import CartButton from "@/components/cart/CartButton";
// Imports the component that handles side effects related to cart changes (e.g., local storage updates, notifications).
import CartEventHandler from "@/components/cart/CartEventHandler";

// Imports various CSS modules required for the cart and product pages.

import "@/styles/CartButton.css";
import "@/styles/CartPopup.css";
import "@/styles/CartItemRow.css";
import "@/styles/CartSummary.css";
import "@/styles/CartNotification.css";
import "@/styles/products.css";

/**
 * @function ProductsLayout
 * @description The root layout component for all pages under the /products path.
 * It provides the CartProvider context and renders persistent cart UI elements.
 * @param {object} props The component props.
 * @param {React.ReactNode} props.children The nested page content (the actual products pages).
 * @returns {JSX.Element} The layout structure.
 */
export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return (
    // 1. **Cart Context Wrapper**
    // Wraps all children and cart-related components with CartProvider to make 
    // the cart state globally available.
    <CartProvider>
      
      {/* 2. **Cart Logic and UI Components** */}
      
      {/* Component responsible for managing side effects like notifications or data persistence. */}
      <CartEventHandler /> 
      
      {/* The persistent button component (e.g., floating corner button) that opens the cart UI. */}
      <CartButton />

      {/* 3. **Main Content Area** */}
      {/* This renders the actual product listing page content. 
          The relative positioning and min-h-screen ensure the content is properly laid out. */}
      <main className="relative min-h-screen px-4 py-6">{children}</main>

    </CartProvider>
  );
}