"use client";

import React from "react";
// Imports the specific CSS module for styling the notifications.
import "@/styles/CartNotification.css";

/**
 * @typedef {("success" | "error" | "info")} NotificationType
 * @description Defines the possible visual types for the notification, used for styling.
 */
type NotificationType = "success" | "error" | "info";

/**
 * @interface CartNotificationProps
 * @description Defines the expected props for the CartNotification component.
 */
interface CartNotificationProps {
  message: string; // The text content to display in the notification.
  type?: NotificationType; // The type of notification (e.g., "success" for styling). Defaults to "info".
  onClose: () => void; // A function to call when the user dismisses the notification.
}

/**
 * @function CartNotification
 * @description Renders a dismissible notification/alert message, typically appearing briefly on screen.
 * @param {CartNotificationProps} props The component props.
 * @returns {JSX.Element} The notification component.
 */
export default function CartNotification({
  message,
  type = "info", // Default type is 'info'.
  onClose,
}: CartNotificationProps) {
  return (
    <div
      // Provides semantic roles for accessibility.
      role="alert" 
      aria-live="polite" // Indicates the content updates are important and should be announced to screen readers.
      // Dynamically sets the CSS class based on the 'type' prop (e.g., cart-notification-success).
      className={`cart-notification cart-notification-${type}`}
    >
      {/* Displays the main message content. */}
      <span className="cart-notification-message">{message}</span>
      
      {/* Close Button */}
      <button
        type="button"
        className="cart-notification-close"
        onClick={onClose} // Calls the parent's handler to dismiss the notification.
        aria-label="Close notification" // Accessibility label for the close icon.
      >
        ✖
      </button>
    </div>
  );
}