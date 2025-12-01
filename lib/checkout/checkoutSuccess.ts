// lib/checkout/useCheckoutSuccess.ts
import { useNotification } from "@/context/NotificationContext";

export function useCheckoutSuccess() {
  const { pushNotification } = useNotification();

  const notifyCheckoutSuccess = (orderId: string) => {
    pushNotification("success", `Order ${orderId} confirmed!`, "buyer");
  };

  return { notifyCheckoutSuccess };
}