"use client";
import { useState } from "react";
import Link from "next/link";

export default function BurgerMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="burger-wrapper">
      {/* Hamburger Icon */}
      <button
        className={`burger-icon ${open ? "active" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label="Toggle Menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Drawer */}
      {open && (
        <div className="burger-drawer glass animate-fadeIn">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/products" onClick={() => setOpen(false)}>Products</Link>
          <Link href="/checkout" onClick={() => setOpen(false)}>Checkout</Link>
          <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
        </div>
      )}
    </div>
  );
}
