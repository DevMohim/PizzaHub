import type { IReview } from "./review.type";

export type OrderStatus =
  | "pending"
  | "accepted"
  | "shipped"
  | "delivered"
  | "rejected"
  | "cancelled";

export interface IOrder {
  _id: string;
  itemId: string;
  itemName: string;
  itemImage: string;
  vendorId: string;
  vendorName?: string;
  vendorEmail?: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  deliveryDate: string; // ISO date string
  deliveryAddress: string;
  message: string;
  status: OrderStatus;
  createdAt: string; // ISO date string
  updatedAt?: string;
  respondedAt?: string;
  shippedAt?: string;
  deliveredAt?: string;
  /** Customer's review for this order — attached by GET /api/orders/my. */
  review?: IReview | null;
}

export interface CreateOrderInput {
  itemId: string;
  deliveryDate: string; // YYYY-MM-DD
  deliveryAddress: string;
  message?: string;
}
