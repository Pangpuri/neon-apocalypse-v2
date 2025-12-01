 "use client";

// Imports core React hooks for state and lifecycle management.
import React, { useState, useEffect } from "react";
// Imports the Next.js Link component for client-side routing.
import Link from "next/link";
// Imports a custom CTA (Call To Action) button component with a glowing effect.
import { GlowCTA } from "@/components/ui";
// Imports global and component-specific CSS styles.
import "@/styles/globals.css";
import "@/styles/Hero.css";
// Imports the list of products to use for the showcase rotation.
import { products } from "@/data/products";

/**
 * @function Page
 * @description The main Home Page component. It features a hero section 
 * with marketing text and a rotating product showcase powered by an interval timer.
 * @returns {JSX.Element} The home page layout.
 */
export default function Page() {
  // 1. **State Initialization**
  
  // State to track the index of the currently displayed product in the `products` array.
  const [currentIndex, setCurrentIndex] = useState(0);

  // 2. **Product Rotation Logic (useEffect)**
  
  // Sets up an effect that runs once after the initial render.
  useEffect(() => {
    // Creates an interval that runs every 5000 milliseconds (5 seconds).
    const interval = setInterval(() => {
      // Updates the index: increments by 1, then uses the modulo operator (%) 
      // to loop back to 0 when the end of the `products` array is reached.
      setCurrentIndex((prev) => (prev + 1) % products.length);
    }, 5000);
    
    // Cleanup function: Clears the interval when the component unmounts 
    // to prevent memory leaks or unexpected behavior.
    return () => clearInterval(interval);
  }, []); // Empty dependency array ensures the effect runs only once.

  // 3. **Data Retrieval**
  
  // Retrieves the current product object based on the rotating index.
  const product = products[currentIndex];

  // 4. **Component Rendering**
  
  return (
    <main className="hero-page">
      {/* Background layer for visual depth/styling. */}
      <div className="hero-bg" />

      {/* Hero Section (Left side: Marketing Content) */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Neon Apocalypse
          </h1>
          <p className="hero-subtitle">
            In a world collapsing, your storefront still shines.
          </p>
          {/* CTA Link: Directs users to the products page. passHref ensures the Link wraps the custom component correctly. */}
          <Link href="/products" passHref>
            <GlowCTA className="glow-cta">Shop Now</GlowCTA>
          </Link>
        </div>

        {/* Product Showcase (Right side: Rotating Product) */}
        <div className="hero-product">
          {/* Displays the image of the currently selected product. */}
          <img
            src={product.image}
            alt={product.name}
            className="hero-product-img"
          />
          {/* Displays the name of the rotating product. */}
          <h3 className="hero-product-name">{product.name}</h3>
          {/* Displays the price of the rotating product. */}
          <p className="hero-product-price">${product.price}</p>
        </div>
      </section>
    </main>
  );
}