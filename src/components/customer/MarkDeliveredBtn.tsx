"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { PackageCheck } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { buttonVariants } from "@/components/ui/button";
import { updateDeliveredOrder } from "@/lib/actions/orders";
import { cn } from "@/lib/utils";
import type { IOrder } from "@/types/order.type";

const MarkDeliveredBtn = ({ order }: { order: IOrder }) => {
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);

  const handleMarkDelivered = async () => {
    setIsUpdating(true);

    try {
      await updateDeliveredOrder(order._id);
      toast.success("Order marked as delivered. Enjoy your pizza!");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not mark the order as delivered",
      );
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <button
            type="button"
            className={cn(
              buttonVariants({ size: "sm" }),
              "cursor-pointer bg-(image:--gradient-primary) text-white hover:opacity-90",
            )}
          >
            <PackageCheck aria-hidden="true" />
            Mark as Delivered
          </button>
        }
      />
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-success/10 text-success">
            <PackageCheck />
          </AlertDialogMedia>
          <AlertDialogTitle>Confirm delivery?</AlertDialogTitle>
          <AlertDialogDescription>
            Confirm that you have received “{order.itemName}”. Once delivered,
            you can leave a rating and review for this order.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline" className="cursor-pointer">
            Not yet
          </AlertDialogCancel>
          <AlertDialogAction
            className="cursor-pointer bg-(image:--gradient-primary) text-white hover:opacity-90"
            disabled={isUpdating}
            onClick={handleMarkDelivered}
          >
            {isUpdating ? "Confirming..." : "Yes, delivered"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default MarkDeliveredBtn;
