// lib/checkout/useCheckoutFail.ts
import { useNotification } from "@/context/NotificationContext";

export function useCheckoutFail() {
  const { pushNotification } = useNotification();

  const notifyCheckoutFail = (errorMsg: string) => {
    pushNotification("error", `Payment failed: ${errorMsg}`, "buyer");
  };

  return { notifyCheckoutFail };
}