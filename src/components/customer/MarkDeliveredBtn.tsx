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
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import type { IOrder } from "@/types/order.type";

const MarkDeliveredBtn = ({ order }: { order: IOrder }) => {
  const { t } = useLanguage();
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);

  const handleMarkDelivered = async () => {
    setIsUpdating(true);

    try {
      await updateDeliveredOrder(order._id);
      toast.success(t("Order marked as delivered. Enjoy your pizza!"));
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? t(error.message)
          : t("Could not mark the order as delivered"),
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
            {t("Mark as Delivered")}
          </button>
        }
      />
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-success/10 text-success">
            <PackageCheck />
          </AlertDialogMedia>
          <AlertDialogTitle>{t("Confirm delivery?")}</AlertDialogTitle>
          <AlertDialogDescription>
            {t(
              "Confirm that you have received “{itemName}”. Once delivered, you can leave a rating and review for this order.",
              { itemName: order.itemName },
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline" className="cursor-pointer">
            {t("Not yet")}
          </AlertDialogCancel>
          <AlertDialogAction
            className="cursor-pointer bg-(image:--gradient-primary) text-white hover:opacity-90"
            disabled={isUpdating}
            onClick={handleMarkDelivered}
          >
            {isUpdating ? t("Confirming...") : t("Yes, delivered")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default MarkDeliveredBtn;
