"use client"; 
// Client-side component (uses hooks like useCart)

import Image from "next/image";
import { useCart } from "@/context";
import { products, type Product } from "@/data/products";

// ✅ Styles
import "@/styles/globals.css";
import "@/styles/products.css";

/**
 * @function ProductsPage
 * Main page for product catalog.
 * - Renders background
 * - Shows neon title
 * - Displays product grid
 */
export default function ProductsPage() {
  const { addItem } = useCart();

  return (
    <main className="products-page relative">
      <Background />

      <h1 className="products-title neon-glow text-center text-4xl md:text-5xl font-bold mb-10">
        Enter the Neon Apocalypse
      </h1>

      <ProductGrid products={products} onAdd={addItem} />
    </main>
  );
}

/* ----------------- Components ----------------- */

/**
 * @function Background
 * Fixed background image + vignette overlay
 */
function Background() {
  return (
    <div className="products-background">
      <img
        src="/cyberpunk-bg03.png"
        alt="Cyberpunk Dystopia"
        className="full-bg"
      />
      <div className="bg-vignette" />
    </div>
  );
}

/**
 * @function ProductGrid
 * Responsive grid for product cards
 */
function ProductGrid({
  products,
  onAdd,
}: {
  products: Product[];
  onAdd: (item: Product) => void;
}) {
  return (
    <section className="product-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((item) => (
        <ProductCard key={item.id} item={item} onAdd={onAdd} />
      ))}
    </section>
  );
}

/**
 * @function ProductCard
 * Individual product card with neon styling
 */
function ProductCard({
  item,
  onAdd,
}: {
  item: Product;
  onAdd: (item: Product) => void;
}) {
  return (
    <div className="product-card bg-black/40 backdrop-blur-md rounded-lg p-4 shadow-neon hover:scale-105 transition-transform">
      <Image
        src={item.image}
        alt={item.name}
        width={200}
        height={200}
        className="product-img mx-auto rounded-md"
      />
      <h3 className="product-name text-lg font-bold text-cyan-300 mt-4">
        {item.name}
      </h3>
      <p className="product-price text-pink-400 font-semibold mb-3">
        ${item.price}
      </p>
      <button
        className="add-cart w-full py-2 rounded-md border border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-black transition-all"
        onClick={() => onAdd(item)}
      >
        Add to Cart
      </button>
    </div>
  );
}
