// app/checkout/layout.tsx

// Imports the necessary type definition for React component children.
import { ReactNode } from "react";
// Imports the custom provider component responsible for managing the shopping cart state.
import { CartProvider } from "@/context/CartProvider";

/**
 * @function CheckoutLayout
 * @description The root layout component for all pages under the /checkout path.
 * It wraps child pages with necessary context (CartProvider) and applies common styling.
 * * @param {object} props The component props.
 * @param {ReactNode} props.children The nested page content or nested layout.
 * @returns {JSX.Element} The layout structure.
 */
export default function CheckoutLayout({ children }: { children: ReactNode }) {
  return (
    // 1. **Cart State Context**
    // Wraps the entire layout with CartProvider to make the cart state accessible 
    // to all components within the checkout flow.
    <CartProvider>
      
      {/* 2. **Outer Layout Container (Styling)** */}
      <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-start p-6">
        
        {/* 3. **Main Content Wrapper** */}
        {/* Defines the main content area with a maximum width for readability and centers it. */}
        <main className="w-full max-w-2xl">{children}</main>
      </div>
    </CartProvider>
  );
}