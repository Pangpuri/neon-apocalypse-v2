// NotificationPopup.tsx
"use client";

import React from "react";
// Imports CSSTransition and TransitionGroup for handling list entry/exit animations.
import { CSSTransition, TransitionGroup } from "react-transition-group";
// Accesses the global notification state and dismissal function.
import { useNotification } from "@/context/NotificationContext";
import "@/styles/notification.css"; // Imports CSS for styling and animations.

/**
 * @function NotificationPopup
 * @description Renders all active notifications, grouping them by their specified position 
 * (e.g., top-right, bottom-center) and handling entrance/exit animations.
 * @returns {JSX.Element} The container holding all animated notification groups.
 */
const NotificationPopup: React.FC = () => {
  // Destructures state and actions from the context.
  const { notifications, dismiss } = useNotification();

  // 1. **Grouping Notifications by Position**
  // Uses Array.prototype.reduce to transform the flat list of notifications into an object 
  // where keys are positions (e.g., "top-right") and values are arrays of notifications for that position.
  const grouped = notifications.reduce<Record<string, typeof notifications>>((acc, n) => {
    // Determine the position, defaulting to "top-right".
    const pos = n.position ?? "top-right"; 
    // Initialize the array for the position if it doesn't exist.
    if (!acc[pos]) acc[pos] = [];
    // Add the notification to the corresponding position array.
    acc[pos].push(n);
    return acc;
  }, {});

  // 2. **Rendering Groups and Animated Items**
  return (
    <>
      {/* Map over the grouped positions (e.g., ['top-right', [n1, n2]], ['bottom-center', [n3]]) */}
      {Object.entries(grouped).map(([position, list]) => (
        <div 
          key={position} 
          // Applies the fixed positioning class based on the position key (e.g., 'top-right' maps to CSS class for that corner).
          className={`notification-container ${position}`}
        >
          {/* TransitionGroup manages the state of CSSTransition children as a list. */}
          <TransitionGroup>
            {/* Map over the list of notifications for the current position group. */}
            {list.map((n) => (
              <CSSTransition
                key={n.id}
                timeout={400} // Matches the duration of the CSS animation.
                classNames="notification" // Base class name for the transition stages (e.g., notification-enter, notification-exit).
              >
                <div
                  className={`notification-box notification-${n.type}`} // Styles the box based on type (success, error, info).
                  role={n.role} // Sets ARIA role for accessibility (e.g., 'alert' or 'status').
                  onClick={() => dismiss(n.id)} // Allows manual dismissal by clicking the box.
                >
                  {n.message}
                </div>
              </CSSTransition>
            ))}
          </TransitionGroup>
        </div>
      ))}
    </>
  );
};

export default NotificationPopup;