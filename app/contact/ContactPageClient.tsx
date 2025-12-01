 "use client"; 
// Directive indicating this component runs on the client side, required for hooks and client-specific APIs (like the map).

// Imports the specific CSS module for styling the contact page.
import "@/styles/contact.css";
// Imports Next.js utility for dynamically loading components.
import dynamic from "next/dynamic";

// Dynamically imports the Map component.
// The ssr: false option disables Server-Side Rendering (SSR) for the Map component, 
// which is essential for map libraries that rely on the 'window' object, which is only available client-side.
const Map = dynamic(() => import("./Map"), { ssr: false });

/**
 * @function ContactPageClient
 * @description The main client component for the Contact Us page. 
 * It sets up the background, imports contact details, and displays the dynamic map.
 * @returns {JSX.Element} The contact page layout.
 */
export default function ContactPageClient() {
  return (
    <>
      {/* 1. **Background Layer** */}
      <div className="background-layer">
        {/* Full-width background image with alt text for accessibility. */}
        <img
          src="/cyberpunk-bg02.png"
          alt="Cyberpunk Dystopia"
          className="full-bg"
        />
        {/* Vignette overlay for visual effect (often darkens edges). */}
        <div className="bg-vignette" />
      </div>

      {/* 2. **Main Content Container** */}
      {/* Uses relative z-10 to ensure content sits above the background layer. */}
      <main className="contact-page relative z-10">
        <header className="contact-header">
          <h1>Contact Us</h1>
        </header>

        {/* Dynamic Map Component */}
        {/* The map will only be rendered on the client side. */}
        <Map />

        {/* Contact Information Section */}
        <section className="contact-info">
          <h2>Get in Touch</h2>
          {/* Email link with mailto protocol. */}
          <p>
            Email:{" "}
            <a href="mailto:contact@neonapocalypse.dev">
              contact@neonapocalypse.dev
            </a>
          </p>
          {/* Twitter (X) link. */}
          <p>
            Twitter:{" "}
            <a href="https://twitter.com/neonapocalypse">
              @neonapocalypse
            </a>
          </p>
        </section>

        {/* Footer/Credit Section */}
        <footer className="footer-credit">
          <p>Powered by Neon Apocalypse</p>
          <p>Created by Pang & Maki</p>
        </footer>
      </main>
    </>
  );
}