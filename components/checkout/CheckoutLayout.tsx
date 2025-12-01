// CheckoutLayout.tsx
"use client";

import { ReactNode, useEffect } from "react";
// Imports the CartProvider, which manages the entire cart state and logic.
import { CartProvider } from "@/context/CartProvider"; 

/**
 * @function CheckoutLayout
 * @description A layout component specifically for the checkout route. It ensures that 
 * all nested pages (e.g., shipping, payment review) have access to the CartContext.
 * @param {object} props The component props.
 * @param {ReactNode} props.children The content of the checkout pages.
 * @returns {JSX.Element} The layout wrapper.
 */
export function CheckoutLayout({ children }: { children: ReactNode }) {
  
  // 1. **Lifecycle Hook**
  // Logs a message when the component mounts, useful for debugging component lifecycle.
  useEffect(() => {
    console.log("✅ CheckoutLayout mounted");
  }, []); // Empty dependency array ensures it runs only once after the initial render.

  // 2. **Component Rendering**
  return (
    // Wraps the children with CartProvider to ensure cart state and operations are available 
    // to every component rendered within this layout.
    <CartProvider>
      <div>
        {/* Simple visual confirmation that the CartProvider is active within this layout. */}
        <p style={{ color: "#22d3ee", fontWeight: "bold" }}>
          ✅ CartProvider active
        </p>
        {children}
      </div>
    </CartProvider>
  );
}