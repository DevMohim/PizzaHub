import { apiFetch, withQuery } from "./client";
import type { IFeaturedReview, IReview } from "@/types/review.type";

/** Public: latest customer reviews for the home page testimonials. */
export const getFeaturedReviews = (limit = 6) =>
  apiFetch<IFeaturedReview[]>(
    withQuery("/api/reviews/featured", { limit: String(limit) }),
    { auth: false },
  );

/** Customer: own review for a specific order (or null). */
export const getOrderReview = (orderId: string, token?: string) =>
  apiFetch<IReview | null>(`/api/reviews/order/${orderId}`, { token });
