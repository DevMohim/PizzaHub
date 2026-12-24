"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Loader2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createReview } from "@/lib/actions/reviews";
import { cn } from "@/lib/utils";
import type { IOrder } from "@/types/order.type";

const MAX_COMMENT_LENGTH = 1000;

interface ReviewDialogProps {
  order: Pick<IOrder, "_id" | "itemName">;
}

/**
 * "Write a review" dialog shown on a delivered order.
 * Star rating (1–5) + comment; submits to POST /api/reviews.
 */
const ReviewDialog = ({ order }: ReviewDialogProps) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activeRating = hovered || rating;

  const resetForm = () => {
    setRating(0);
    setHovered(0);
    setComment("");
    setError(null);
  };

  const handleSubmit = async () => {
    const text = comment.trim();

    if (rating < 1 || rating > 5) {
      setError("Please select a star rating.");
      return;
    }
    if (!text) {
      setError("Please write a short comment about your order.");
      return;
    }
    if (text.length > MAX_COMMENT_LENGTH) {
      setError(`Comment must be ${MAX_COMMENT_LENGTH} characters or less.`);
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      await createReview({
        orderId: order._id,
        rating,
        comment: text,
        images: [],
      });
      toast.success("Thanks! Your review is now live.");
      setOpen(false);
      resetForm();
      router.refresh();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Could not submit your review.";
      setError(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (isSubmitting) return;
        setOpen(next);
        if (!next) resetForm();
      }}
    >
      <DialogTrigger
        render={
          <Button type="button" size="sm" variant="outline" className="cursor-pointer">
            <Star aria-hidden="true" />
            Write a review
          </Button>
        }
      />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Rate your order</DialogTitle>
          <DialogDescription>
            How was the {order.itemName}? Your review will appear on the home
            page for other pizza lovers.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-1">
          {/* Star rating */}
          <div className="space-y-1.5">
            <Label>Your rating</Label>
            <div
              className="flex items-center gap-1"
              role="radiogroup"
              aria-label="Star rating"
              onMouseLeave={() => setHovered(0)}
            >
              {Array.from({ length: 5 }).map((_, index) => {
                const value = index + 1;
                const filled = value <= activeRating;
                return (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={rating === value}
                    aria-label={`${value} star${value > 1 ? "s" : ""}`}
                    disabled={isSubmitting}
                    onMouseEnter={() => setHovered(value)}
                    onFocus={() => setHovered(value)}
                    onBlur={() => setHovered(0)}
                    onClick={() => {
                      setRating(value);
                      setError(null);
                    }}
                    className="cursor-pointer rounded-md p-0.5 transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed"
                  >
                    <Star
                      className={cn(
                        "size-7 transition-colors",
                        filled
                          ? "fill-warning text-warning"
                          : "text-muted-foreground/40",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
              {rating > 0 ? (
                <span className="text-muted-foreground ml-2 text-xs">
                  {rating} / 5
                </span>
              ) : null}
            </div>
          </div>

          {/* Comment */}
          <div className="space-y-1.5">
            <Label htmlFor={`review-comment-${order._id}`}>Your review</Label>
            <Textarea
              id={`review-comment-${order._id}`}
              value={comment}
              onChange={(e) => {
                setComment(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Tell others what you liked about this pizza..."
              rows={4}
              maxLength={MAX_COMMENT_LENGTH}
              disabled={isSubmitting}
            />
            <p className="text-muted-foreground text-right text-xs">
              {comment.length} / {MAX_COMMENT_LENGTH}
            </p>
          </div>

          {error ? (
            <p className="text-destructive text-sm" role="alert">
              {error}
            </p>
          ) : null}
        </div>

        <DialogFooter>
          <DialogClose
            render={
              <Button
                type="button"
                variant="outline"
                className="cursor-pointer"
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            }
          />
          <Button
            type="button"
            className="cursor-pointer bg-(image:--gradient-primary) text-white hover:opacity-90"
            disabled={isSubmitting}
            onClick={handleSubmit}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" aria-hidden="true" />
                Submitting...
              </>
            ) : (
              "Submit review"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ReviewDialog;
