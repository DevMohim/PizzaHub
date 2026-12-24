import { apiFetch } from "@/lib/api/client";
import type { CreateOrderInput } from "@/types/order.type";

// Customer: নতুন order তৈরি (POST)
export const createOrder = async (data: CreateOrderInput) => {
  if (!data) throw new Error("Order data is required.");

  return apiFetch<{ message: string; insertedId: string }>("/api/orders", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

// Customer: নিজের pending order cancel (DELETE)
export const cancelOrder = async (id: string) => {
  if (!id) throw new Error("Order id is required.");

  return apiFetch<{ message: string }>(`/api/orders/${id}/cancel`, {
    method: "DELETE",
  });
};

// Customer: shipped order delivered হিসেবে confirm করে
export const updateDeliveredOrder = async (id: string) => {
  if (!id) throw new Error("Order id is required.");

  return apiFetch<{ message: string }>(`/api/orders/${id}/deliver`, {
    method: "PATCH",
  });
};

// ---------- Vendor ----------

export const updateAcceptedOrder = async (id: string) => {
  if (!id) throw new Error("Order id is required.");

  return apiFetch<{ message: string }>(`/api/orders/${id}/accept`, {
    method: "PATCH",
  });
};

export const updateRejectOrder = async (id: string) => {
  if (!id) throw new Error("Order id is required.");

  return apiFetch<{ message: string }>(`/api/orders/${id}/reject`, {
    method: "PATCH",
  });
};

// Vendor: accepted order shipped হিসেবে mark করে
export const updateShippedOrder = async (id: string) => {
  if (!id) throw new Error("Order id is required.");

  return apiFetch<{ message: string }>(`/api/orders/${id}/ship`, {
    method: "PATCH",
  });
};
