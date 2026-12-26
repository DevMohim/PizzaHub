"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { Trash2Icon, XCircle } from "lucide-react";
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
import { cancelOrder } from "@/lib/actions/orders";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import type { IOrder } from "@/types/order.type";

const CancelOrderBtn = ({ order }: { order: IOrder }) => {
  const { t } = useLanguage();
  const router = useRouter();
  const [isCancelling, setIsCancelling] = useState(false);

  const handleCancelOrder = async () => {
    setIsCancelling(true);

    try {
      // Token apiFetch নিজেই পাঠায়। id হবে order._id, itemId নয়।
      await cancelOrder(order._id);
      toast.success(t("Order deleted"));
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? t(error.message)
          : t("Could not cancel the order"),
      );
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <button
            type="button"
            className={cn(
              buttonVariants({ variant: "destructive", size: "sm" }),
              "cursor-pointer",
            )}
          >
            <XCircle aria-hidden="true" />
            {t("Cancel order")}
          </button>
        }
      />
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>{t("Cancel Order?")}</AlertDialogTitle>
          <AlertDialogDescription>
            {t(
              "This will permanently delete your pending order. This cannot be undone.",
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline" className="cursor-pointer">
            {t("Keep order")}
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            className="cursor-pointer"
            disabled={isCancelling}
            onClick={handleCancelOrder}
          >
            {isCancelling ? t("Deleting...") : t("Confirm")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default CancelOrderBtn;
