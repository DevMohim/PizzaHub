import type { OrderStatus } from "@/types/order.type";

type OrderStatusStyle = { label: string; className: string };

/**
 * Shared status capsule styles for every order surface (customer, vendor).
 * Flow: pending → accepted → shipped → delivered.
 */
export const ORDER_STATUS_STYLES: Record<OrderStatus, OrderStatusStyle> = {
  pending: {
    label: "Pending",
    className: "bg-warning/10 text-warning ring-warning/30",
  },
  accepted: {
    label: "Accepted",
    className: "bg-success/10 text-success ring-success/30",
  },
  shipped: {
    label: "Shipped",
    className: "bg-info/10 text-info ring-info/30",
  },
  delivered: {
    label: "Delivered",
    className: "bg-primary/10 text-primary ring-primary/30",
  },
  rejected: {
    label: "Rejected",
    className: "bg-destructive/10 text-destructive ring-destructive/30",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-muted text-muted-foreground ring-border",
  },
};

export const getOrderStatusStyle = (
  status?: OrderStatus | null,
): OrderStatusStyle => ORDER_STATUS_STYLES[status ?? "pending"] ?? ORDER_STATUS_STYLES.pending;
