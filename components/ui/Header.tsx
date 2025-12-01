"use client";
import Link from "next/link";
import BurgerMenu from "./BurgerMenu";
import "@/styles/header_footer.css";
import "@/styles/BurgerMenu.css";

export function Header() {
  return (
    <header className="header-container">
      {/* Logo */}
      <h1 className="header-logo">Neon Apocalypse</h1>

      {/* Desktop Navigation */}
      <nav className="header-nav">
        <Link href="/" className="nav-link">Home</Link>
        <Link href="/products" className="nav-link">Products</Link>
        <Link href="/checkout" className="nav-link">Checkout</Link>
        <Link href="/contact" className="nav-link">Contact</Link>
      </nav>

      {/* Mobile Burger Menu */}
      <div className="burger-nav">
        <BurgerMenu />
      </div>
    </header>
  );
}
