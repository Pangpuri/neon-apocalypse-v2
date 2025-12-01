// @/types/notification.ts

/**
 * @typedef {string} NotificationType
 * @description Defines the category/intent of the notification, used primarily for styling and tone.
 */
export type NotificationType = "success" | "error" | "info";

/**
 * @typedef {string} NotificationRole
 * @description Defines the audience or context of the notification (e.g., buyer-related activity vs. seller dashboard alert).
 */
export type NotificationRole = "buyer" | "seller";

/**
 * @typedef {string} NotificationPosition
 * @description Defines the supported screen coordinates where the notification popup will render.
 * ตำแหน่งของ Notification บนหน้าจอ
 */
export type NotificationPosition =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left"
  | "bottom-center";

/**
 * @interface Notification
 * @description The complete structure of a single active notification object stored in the global state.
 */
export interface Notification {
  id: string; // Unique identifier for the notification.
  type: NotificationType;
  message: string;
  role: NotificationRole;
  createdAt: number; // Timestamp of creation, used for sorting or time-to-live (TTL).
  duration: number; // Display time in milliseconds (e.g., 4000ms for 4 seconds).
  position: NotificationPosition; // Screen corner or area where the popup should appear.
}

/**
 * @interface NotificationContextValue
 * @description Defines the public API (value) exposed by the NotificationContext Provider.
 */
export interface NotificationContextValue {
  notifications: Notification[]; // The array of all currently active notifications.
  
  /**
   * @method pushNotification
   * @description Creates a new notification and adds it to the queue.
   * @param {NotificationType} type The category of the notification.
   * @param {string} message The content text to display.
   * @param {NotificationRole} role The context/audience of the notification.
   * @param {object} [options] Optional settings.
   * @param {number} [options.duration] Override the default display time (ms).
   * @param {NotificationPosition} [options.position] Override the default screen position.
   */
  pushNotification: (
    type: NotificationType,
    message: string,
    role: NotificationRole,
    options?: { duration?: number; position?: NotificationPosition }
  ) => void;
  
  /**
   * @method dismiss
   * @description Removes a notification by its unique ID.
   * @param {string} id The ID of the notification to dismiss.
   */
  dismiss: (id: string) => void;
  
  /**
   * @method clear
   * @description Removes all currently active notifications immediately.
   */
  clear: () => void;
  
  /**
   * @method updateNotification
   * @description Updates the message content of an existing notification (useful for progress updates).
   * @param {string} id The ID of the notification to update.
   * @param {string} message The new content text.
   */
  updateNotification: (id: string, message: string) => void;
}