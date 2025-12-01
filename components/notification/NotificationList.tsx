"use client";

import { useNotification } from "@/context/NotificationContext"; // ✅ Use the actual file path
import type { Notification } from "@lib/types/notification"; // ✅ Import Notification type

export default function NotificationList() {
  const { notifications, dismiss, clear } = useNotification();

  if (notifications.length === 0) {
    return null; // No notifications to display
  }

  const badgeColor = (type: Notification["type"]) => {
    switch (type) {
      case "success":
        return "bg-green-100 text-green-800 border-green-300";
      case "error":
        return "bg-red-100 text-red-800 border-red-300";
      case "info":
        return "bg-blue-100 text-blue-800 border-blue-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  return (
    <div className="fixed bottom-4 right-4 w-80 space-y-2 z-50">
      {notifications.map((n) => (
        <div
          key={n.id}
          className={`flex items-center justify-between border rounded p-3 shadow ${badgeColor(
            n.type
          )}`}
        >
          <div className="flex flex-col">
            <span className="font-semibold capitalize">{n.type}</span>
            <span className="text-sm">{n.message}</span>
            <span className="text-xs text-gray-500">
              Role: {n.role} • {new Date(n.createdAt).toLocaleTimeString()}
            </span>
            {/* Additional info about position and duration */}
            <span className="text-xs text-gray-400">
              Position: {n.position} • TTL: {n.duration}ms
            </span>
          </div>
          <button
            className="ml-2 text-sm text-gray-600 hover:text-black"
            onClick={() => dismiss(n.id)}
          >
            ✖
          </button>
        </div>
      ))}

      <button
        className="w-full bg-gray-200 text-gray-700 py-1 rounded hover:bg-gray-300 text-sm"
        onClick={clear}
      >
        Clear All
      </button>
    </div>
  );
}
