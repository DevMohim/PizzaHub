export interface IReview {
  _id: string;
  userId: string;
  orderId: string;
  productId: string;
  vendorId: string;
  rating: number;
  comment: string;
  images: string[];
  isVerifiedPurchase: boolean;
  createdAt: string;
  updatedAt?: string;
}

/** Public review shape used by the home page testimonials. */
export interface IFeaturedReview {
  _id: string;
  rating: number;
  comment: string;
  createdAt: string;
  isVerifiedPurchase?: boolean;
  customerName: string;
  customerImage?: string | null;
  itemName?: string;
}

export interface CreateReviewInput {
  orderId: string;
  rating: number;
  comment: string;
  images?: string[];
}
