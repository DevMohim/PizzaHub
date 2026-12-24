import { apiFetch } from "@/lib/api/client";
import type { CreateReviewInput, IReview } from "@/types/review.type";

// Customer: delivered order এর জন্য review জমা দেয়
export const createReview = async (data: CreateReviewInput) => {
  if (!data?.orderId) throw new Error("Order id is required.");

  return apiFetch<{ message: string; insertedId: string; review: IReview }>(
    "/api/reviews",
    {
      method: "POST",
      body: JSON.stringify(data),
    },
  );
};
