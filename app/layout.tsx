// app/layout.tsx

// Imports global CSS files and specific layout CSS.
import "@/styles/globals.css";

import "@/styles/layout.css";
// Imports the Metadata type for SEO configuration.
import type { Metadata } from "next";
// Imports the reusable Header component.
import { Header } from "@/components/ui/Header";
// Imports the global context provider for managing notifications.
import { NotificationProvider } from "@/context/NotificationContext"; // ✅ import provider

// 1. **Metadata Configuration (Server-Side)**
// Defines the static metadata for the application, used by Next.js for SEO and <head> tags.
export const metadata: Metadata = {
  title: "Neon Apocalypse",
  description: "Sci-fi storefront in a collapsing world",
};

/**
 * @function RootLayout
 * @description The main layout component that wraps every page in the application.
 * It sets the HTML structure, global styles, and application-wide context providers.
 * @param {object} props The component props.
 * @param {React.ReactNode} props.children The nested page content or nested layouts.
 * @returns {JSX.Element} The root HTML structure.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Sets the language attribute for accessibility and SEO.
    <html lang="en">
      {/* Applies global body styles and text color. overflow-x-hidden prevents horizontal scrollbars. */}
      <body className="layout-body text-white overflow-x-hidden font-sans">
        
        {/* 2. **Global Context Provider** */}
        {/* Wraps the entire application with the NotificationProvider, making the notification 
            state and functions accessible to any child component. */}
        <NotificationProvider>
          
          {/* ✅ Global Header */}
          {/* Renders the persistent header/navigation bar across all pages. */}
          <Header />

          {/* ✅ Main content */}
          {/* Renders the current page content (children). 
              Sets min-height and a z-index to ensure content sits above any background layers. */}
          <main className="relative z-10 min-h-screen">{children}</main>

          {/* ✅ Global Footer */}
          {/* Renders a simple, persistent footer across all pages. */}
          <footer className="w-full px-6 py-4 text-center neon-border mt-8">
            <p className="text-sm text-gray-400">
              © 2025 Neon Apocalypse Theme. All rights reserved.
            </p>
          </footer>
        </NotificationProvider>
      </body>
    </html>
  );
}