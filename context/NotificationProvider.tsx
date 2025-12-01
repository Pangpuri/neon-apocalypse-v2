// @/context/NotificationContext.tsx
"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  useEffect,
} from "react";
// Imports necessary type definitions for the Notification structure and context value.
import type {
  Notification,
  NotificationType,
  NotificationRole,
  NotificationContextValue,
  NotificationPosition,
} from "@/lib/types/notification";

/**
 * @interface NotificationOptions
 * @description Optional parameters for customizing the notification behavior.
 */
interface NotificationOptions {
  duration?: number; // How long the notification should display (default 4000ms).
  position?: NotificationPosition; // Where the notification should appear on screen.
}

// 1. **Context Creation**
// Creates the React Context object with an initial value of undefined.
const NotificationContext = createContext<NotificationContextValue | undefined>(
  undefined
);

/**
 * @function NotificationProvider
 * @description Manages the array of active notifications, auto-dismiss timers, 
 * and provides functions to manipulate the notifications globally.
 * @param {object} props The component props.
 * @param {React.ReactNode} props.children The wrapped application components.
 * @returns {JSX.Element} The Context Provider component.
 */
export const NotificationProvider = ({ children }: { children: React.ReactNode }) => {
  // State: The array of all currently visible notification objects.
  const [notifications, setNotifications] = useState<Notification[]>([]);
  // Ref: Stores timeout IDs for automatic dismissal, allowing them to be cleared later (e.g., on unmount or manual dismiss).
  const timers = useRef<Record<string, NodeJS.Timeout>>({});

  // 2. **Core Operations**

  /**
   * @function dismiss
   * @description Removes a notification by its ID and clears its associated auto-dismiss timer.
   */
  const dismiss = useCallback((id: string) => {
    // Remove the notification from the state array using a filter.
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    
    // Clear the JavaScript timeout and delete the ref entry.
    if (timers.current[id]) {
      clearTimeout(timers.current[id]);
      delete timers.current[id];
    }
  }, []); // Stable function reference.

  /**
   * @function clear
   * @description Removes all active notifications and clears all associated timers.
   */
  const clear = useCallback(() => {
    setNotifications([]);
    // Clear all timeouts stored in the ref.
    Object.values(timers.current).forEach(clearTimeout);
    timers.current = {}; // Reset the ref object.
  }, []);

  /**
   * @function pushNotification
   * @description Creates a new notification object, adds it to the state, and sets an auto-dismiss timer.
   */
  const pushNotification = useCallback(
    (
      type: NotificationType,
      message: string,
      role: NotificationRole, 
      options: { duration?: number; position?: NotificationPosition } = {} // Set options as an optional object
    ) => {
      // Generate a unique ID (uses standard crypto API if available, falls back to timestamp+random).
      const id =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random()}`;
      const createdAt = Date.now();
      // Apply default duration (4000ms) if options.duration is undefined.
      const duration = options.duration ?? 4000; 
      // Apply default position ("top-right") if options.position is undefined.
      const position = options.position ?? "top-right"; 

      // Construct the new Notification object.
      const next: Notification = {
        id,
        type,
        message,
        role,
        createdAt,
        duration, 
        position, 
      };

      // Add the new notification to the state array.
      setNotifications((prev) => [...prev, next]);

      // Set auto-dismiss timer and store its ID in the ref.
      const timeout = setTimeout(() => dismiss(id), duration);
      timers.current[id] = timeout;
    },
    [dismiss] // Depend on dismiss function.
  );

  /**
   * @function updateNotification
   * @description Finds an existing notification by ID and updates only its message content.
   */
  const updateNotification = useCallback((id: string, message: string) => {
    setNotifications((prev) =>
      // Map through the array and update the message property for the matching notification ID.
      prev.map((n) => (n.id === id ? { ...n, message } : n))
    );
  }, []);

  // 3. **Cleanup Effect**
  
  // Runs on component unmount to clear all timers and prevent memory leaks.
  useEffect(() => {
    return () => {
      Object.values(timers.current).forEach(clearTimeout);
    };
  }, []); 

  // 4. **Context Value**
  
  // The final object provided to consumers, matching the NotificationContextValue type.
  const value: NotificationContextValue = {
    notifications,
    pushNotification,
    dismiss,
    clear,
    updateNotification,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

// 5. **Custom Hook**

/**
 * @function useNotification
 * @description Custom hook to easily consume the NotificationContext.
 * @returns {NotificationContextValue} The notification context object.
 * @throws {Error} If used outside of NotificationProvider.
 */
export const useNotification = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error("useNotification must be used within NotificationProvider");
  }
  return ctx;
};