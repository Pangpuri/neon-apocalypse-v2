// DemoStackedNotifications.tsx
"use client";

import React from "react";
// Imports the custom hook to access the notification system functions.
import { useNotification } from "@/context/NotificationContext";

/**
 * @function DemoStackedNotifications
 * @description A client component that demonstrates the functionality of the 
 * global notification system, specifically showing how multiple notifications 
 * can stack or appear in different positions.
 * @returns {JSX.Element} The demo UI with buttons to trigger notifications.
 */
export default function DemoStackedNotifications() {
  // Destructures the function used to trigger a new notification.
  const { pushNotification } = useNotification();

  /**
   * @function handleStacked
   * @description Triggers three notifications in quick succession, all set to 
   * appear in the "top-right" position to demonstrate stacking behavior.
   */
  const handleStacked = () => {
    // Call multiple notifications sequentially
    
    // 1. Success notification (will appear at the bottom of the stack).
    pushNotification("success", "✅ Order confirmed!", "buyer", {
      duration: 4000,
      position: "top-right",
    });

    // 2. Info notification (will stack on top of the success notification).
    pushNotification("info", "ℹ️ Receipt generated", "buyer", {
      duration: 5000,
      position: "top-right",
    });

    // 3. Error notification (will stack on top of the info notification).
    pushNotification("error", "❌ Payment gateway timeout", "buyer", {
      duration: 6000,
      position: "top-right",
    });
  };

  /**
   * @function handleMixedPositions
   * @description Triggers three notifications in different screen positions 
   * (bottom-center, bottom-left, top-left) to demonstrate position handling.
   */
  const handleMixedPositions = () => {
    // 1. Success notification at bottom-center.
    pushNotification("success", "🎉 Welcome back!", "seller", {
      duration: 4000,
      position: "bottom-center",
    });

    // 2. Info notification at bottom-left.
    pushNotification("info", "📦 New order received", "seller", {
      duration: 5000,
      position: "bottom-left",
    });

    // 3. Error notification at top-left.
    pushNotification("error", "⚠️ Stock low warning", "seller", {
      duration: 6000,
      position: "top-left",
    });
  };

  return (
    <div className="demo-page p-8 bg-gray-900 text-white min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-cyan-400">Stacked Notifications Demo</h1>
      <div className="btn-group space-x-4">
        {/* Button to trigger the stacked notifications at top-right. */}
        <button 
          onClick={handleStacked}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition duration-200"
        >
          Show Stacked (Top-Right)
        </button>
        {/* Button to trigger notifications in various screen corners/positions. */}
        <button 
          onClick={handleMixedPositions}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded transition duration-200"
        >
          Show Mixed Positions
        </button>
      </div>
    </div>
  );
}