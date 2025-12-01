// NotificationBadge.tsx
"use client";

import { useNotification } from "@/context/NotificationContext"; // ✅ Use the actual file path

/**
 * @function NotificationBadge
 * @description A component that displays a badge with the count of active notifications.
 * It uses the global NotificationContext state.
 * @returns {JSX.Element | null} The notification icon and badge, or null if no notifications are present.
 */
export default function NotificationBadge() {
  // Access the notifications array from the Notification Context.
  const { notifications } = useNotification();

  // Calculate the number of active notifications.
  const count: number = notifications.length;

  // Conditional Rendering
  if (count === 0) {
    return null; // ✅ Do not render if there are no active notifications.
  }

  return (
    <div className="relative inline-block">
      {/* Notification Icon */}
      <span
        className="text-2xl cursor-pointer hover:scale-110 transition-transform duration-200"
        aria-label="Notifications" // Accessibility label for the icon.
      >
        🔔
      </span>

      {/* Badge (Red Counter) */}
      <span
        className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold
                   rounded-full px-2 py-0.5 shadow-lg animate-pulse" // Tailwind classes for positioning, styling, and animation.
      >
        {/* Displays the current count of active notifications. */}
        {count}
      </span>
    </div>
  );
}