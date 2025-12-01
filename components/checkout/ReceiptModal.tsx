// components/checkout/ReceiptModal.tsx
"use client";

import React, { useRef } from "react";
import { CSSTransition } from "react-transition-group";
import OrderConfirmation from "./OrderConfirmation";
import { useNotification } from "@/context/NotificationContext"; 
import "@/styles/receipt.css";

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string;
  transactionId: string;
  customer?: {
    name: string;
    email: string;
    address: string;
  };
  summary?: {
    total: number;
    currency: string;
  };
}

const ReceiptModal: React.FC<ReceiptModalProps> = ({
  isOpen,
  onClose,
  orderId,
  transactionId,
  customer,
  summary,
}) => {
  const { pushNotification } = useNotification();

  // ✅ Create a ref for CSSTransition to avoid findDOMNode
  const nodeRef = useRef<HTMLDivElement>(null);

  const handleClose = () => {
    onClose();
    if (pushNotification) {
      pushNotification("info", "📄 Receipt closed", "buyer", {
        duration: 3000,
        position: "bottom-center",
      });
    }
  };

  return (
    <CSSTransition
      in={isOpen}
      timeout={300}
      classNames={{
        enter: "receipt-enter",
        enterActive: "receipt-enter-active",
        exit: "receipt-exit",
        exitActive: "receipt-exit-active",
      }}
      unmountOnExit
      nodeRef={nodeRef} // ✅ Pass nodeRef here
    >
      <div
        ref={nodeRef} // ✅ Attach ref to the root element
        className="receipt-overlay"
        role="dialog"
        aria-modal="true"
        aria-labelledby="receipt-title"
        onClick={handleClose}
      >
        <div
          className="receipt-modal"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={handleClose}
            className="receipt-close-btn"
            aria-label="Close receipt"
          >
            ✖
          </button>

          <OrderConfirmation
            orderId={orderId}
            transactionId={transactionId}
            customer={customer}
            summary={summary}
          />
        </div>
      </div>
    </CSSTransition>
  );
};

export default ReceiptModal;
