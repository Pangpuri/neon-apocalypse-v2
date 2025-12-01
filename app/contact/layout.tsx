// app/contact/layout.tsx

/**
 * @function ContactLayout
 * @description The root layout component for all pages under the /contact path.
 * It applies common styling (dark background, text color) to wrap its child components (pages).
 * @param {object} props The component props.
 * @param {React.ReactNode} props.children The nested page content.
 * @returns {JSX.Element} The layout structure.
 */
export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 1. **Root Section Container (Styling)**
    // Sets a full-height, black background, "neon-green" text color, 
    // and uses flex layout to ensure proper vertical arrangement.
    <section className="min-h-screen bg-black text-neon-green flex flex-col">
      
      {/* 2. **Main Content Wrapper** */}
      {/* The <main> element wraps the children (the actual contact page content). 
          flex-1 ensures this main content area takes up all available vertical space. 
          p-8 adds padding around the content. */}
      <main className="flex-1 p-8">{children}</main>

    </section>
  );
}