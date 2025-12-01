// Imports the client component which contains the actual logic (hooks, state, event handlers).
import ContactPageClient from "./ContactPageClient";

/**
 * @function ContactPage
 * @description A Server Component that serves as the page wrapper for the /contact route.
 * Its primary purpose is to render the ContactPageClient component.
 * This pattern (Server Component wrapper around a Client Component child) is standard 
 * in Next.js to ensure the client-side bundle remains minimal while allowing for server-side 
 * rendering of static parts if they existed here.
 * @returns {JSX.Element} The client-side contact page component.
 */
export default function ContactPage() {
  // Renders the client component, effectively delegating all interactivity and state management to it.
  return <ContactPageClient />;
}