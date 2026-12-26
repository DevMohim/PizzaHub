// src/components/home/Testimonials.tsx
import TestimonialsContent, {
  type Testimonial,
} from "@/components/TestimonialsContent";
import { getFeaturedReviews } from "@/lib/api/reviews";
import type { IFeaturedReview } from "@/types/review.type";

const MAX_FEATURED_REVIEWS = 6;

const FALLBACK_TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Ordered a pepperoni for the family on Friday night and it showed up still steaming. The order status updated the whole way, so no guessing when to set the table.",
    name: "Ayesha Rahman",
    meta: "Customer · Dhaka",
    initials: "AR",
    avatarClassName: "bg-primary/15 text-primary",
  },
  {
    quote:
      "I love that every item I see has already been approved. I've never clicked on something that turned out to be missing or out of date — the menu just works.",
    name: "Tanvir Hasan",
    meta: "Customer · Chattogram",
    initials: "TH",
    avatarClassName: "bg-accent text-accent-foreground",
  },
  {
    quote:
      "Placing the order took under a minute: pick the pizza, add the address, choose the delivery date. I cancelled one pending order and it went through instantly.",
    name: "Sadia Islam",
    meta: "Customer · Sylhet",
    initials: "SI",
    avatarClassName: "bg-primary/15 text-primary",
  },
  {
    quote:
      "The category and location filters made finding a proper vegetarian pizza genuinely easy. Ended up ordering from a small place two streets away.",
    name: "Rakib Hossain",
    meta: "Customer · Dhaka",
    initials: "RH",
    avatarClassName: "bg-accent text-accent-foreground",
  },
  {
    quote:
      "My dashboard shows every order with its status and delivery date in one list. As someone who orders lunch at work constantly, that's the feature I needed.",
    name: "Nusrat Jahan",
    meta: "Customer · Khulna",
    initials: "NJ",
    avatarClassName: "bg-primary/15 text-primary",
  },
  {
    quote:
      "Support replied about a delivery question the same evening, and the vendor had already accepted the order. Small touches, but that's why I keep coming back.",
    name: "Imran Kabir",
    meta: "Customer · Rajshahi",
    initials: "IK",
    avatarClassName: "bg-accent text-accent-foreground",
  },
];

const getInitials = (name?: string | null) => {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "PH";
  return parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
};

const toTestimonial = (review: IFeaturedReview, index: number): Testimonial => ({
  id: review._id,
  quote: review.comment,
  name: review.customerName || "PizzaHub Customer",
  meta: review.itemName
    ? `Verified order · ${review.itemName}`
    : "Verified customer",
  metaKey: review.itemName ? "Verified order · {item}" : undefined,
  metaVars: review.itemName ? { item: review.itemName } : undefined,
  initials: getInitials(review.customerName),
  avatarUrl: review.customerImage || null,
  rating: review.rating,
  avatarClassName:
    index % 2 === 0
      ? "bg-primary/15 text-primary"
      : "bg-accent text-accent-foreground",
});

/**
 * Home page testimonials — real customer reviews from delivered orders.
 * Falls back to the curated set when the database has no reviews yet.
 */
const Testimonials = async () => {
  let testimonials: Testimonial[] = FALLBACK_TESTIMONIALS;

  try {
    const reviews = await getFeaturedReviews(MAX_FEATURED_REVIEWS);
    if (Array.isArray(reviews) && reviews.length > 0) {
      testimonials = reviews
        .slice(0, MAX_FEATURED_REVIEWS)
        .map(toTestimonial);
    }
  } catch (error) {
    console.error("Failed to load featured reviews:", error);
  }

  return <TestimonialsContent testimonials={testimonials} />;
};

export default Testimonials;
