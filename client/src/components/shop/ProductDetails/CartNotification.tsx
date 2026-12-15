import { CircleAlert, CircleCheck, X } from "lucide-react";

export interface CartNotificationData {
  type: "success" | "warning" | "error";
  message: string;
}

interface CartNotificationProps {
  notification: CartNotificationData | null;
  onDismiss: () => void;
}

const CartNotification = ({ notification, onDismiss }: CartNotificationProps) => {
  if (!notification) return null;

  const Icon = notification.type === "success" ? CircleCheck : CircleAlert;

  return (
    <div
      role={notification.type === "error" ? "alert" : "status"}
      className={`shop-cart-banner shop-cart-banner-${notification.type}`}
    >
      <Icon aria-hidden="true" size={20} />
      <span>{notification.message}</span>
      <button type="button" aria-label="Dismiss cart notification" onClick={onDismiss}>
        <X aria-hidden="true" size={18} />
      </button>
    </div>
  );
};

export default CartNotification;
