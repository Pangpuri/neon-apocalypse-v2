// components/cart/CartEventHandler.tsx
// This component subscribes to cart events for logging, analytics, or side effects.

"use client"; 
// Directive indicating this component runs on the client side.

import React, { useEffect } from "react";
// ✅ Use from barrel export
import { useCart } from "@/context"; 
import { CartEvent } from "@/lib/cart/CartEvents";

/**
 * @function CartEventHandler
 * @description A component dedicated to subscribing to the internal CartEventBus.
 * It logs all events for debugging/analytics and demonstrates sending them to a backend service.
 * It renders no visible UI.
 * @returns {null} Renders nothing (headless component).
 */
const CartEventHandler: React.FC = () => {
  const { eventBus } = useCart();

  useEffect(() => {
    // 1. **Subscribe to Events**
    const unsub = eventBus.subscribe((e: CartEvent) => {
      // ✅ Log to console
      console.log("[CartEvent]", e.type, e.payload);

      // 2. **Backend Logging (Disabled for now)**
      // Uncomment when /api/cart-log is ready
      /*
      try {
        fetch("/api/cart-log", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: e.type,
            payload: e.payload,
            timestamp: new Date().toISOString(),
          }),
        });
      } catch (err) {
        console.error("Failed to send log:", err);
      }
      */
    });

    // 3. **Cleanup Function**
    return () => unsub();
  }, [eventBus]);

  // ✅ Does not render UI
  return null; 
};

export default CartEventHandler;
