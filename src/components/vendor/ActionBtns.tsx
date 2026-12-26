"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { CookingPot, Truck, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { IOrder } from "@/types/order.type";
import {
  updateAcceptedOrder,
  updateRejectOrder,
  updateShippedOrder,
} from "@/lib/actions/orders";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

type BusyAction = "accept" | "reject" | "ship" | null;

const ActionBtns = ({ order }: { order: IOrder }) => {
  const router = useRouter();
  const { t } = useLanguage();
  const [busy, setBusy] = useState<BusyAction>(null);

  const run = async (
    action: Exclude<BusyAction, null>,
    request: (id: string) => Promise<unknown>,
    successMsg: string,
    fallbackError: string,
  ) => {
    setBusy(action);
    try {
      await request(order._id);
      toast.success(successMsg);
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? t(error.message) : fallbackError);
    } finally {
      setBusy(null);
    }
  };

  // Pending order → vendor accept / reject
  if (order.status === "pending") {
    return (
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="destructive"
          size="sm"
          className="cursor-pointer"
          onClick={() =>
            run(
              "reject",
              updateRejectOrder,
              t("Order rejected"),
              t("Failed to reject order"),
            )
          }
          disabled={busy !== null}
        >
          <XCircle aria-hidden="true" />
          {busy === "reject" ? t("Rejecting...") : t("Reject")}
        </Button>
        <Button
          type="button"
          size="sm"
          className="cursor-pointer bg-(image:--gradient-primary) text-white hover:opacity-90"
          onClick={() =>
            run(
              "accept",
              updateAcceptedOrder,
              t("Order approved"),
              t("Failed to approve order"),
            )
          }
          disabled={busy !== null}
        >
          <CookingPot aria-hidden="true" />
          {busy === "accept" ? t("Approving...") : t("Approve")}
        </Button>
      </div>
    );
  }

  // Accepted order → vendor marks it as shipped
  if (order.status === "accepted") {
    return (
      <Button
        type="button"
        size="sm"
        className="cursor-pointer bg-(image:--gradient-primary) text-white hover:opacity-90"
        onClick={() =>
          run(
            "ship",
            updateShippedOrder,
            t("Order marked as shipped"),
            t("Failed to mark as shipped"),
          )
        }
        disabled={busy !== null}
      >
        <Truck aria-hidden="true" />
        {busy === "ship" ? t("Shipping...") : t("Mark as Shipped")}
      </Button>
    );
  }

  // shipped → delivered (customer's action), rejected, cancelled: nothing to do
  return null;
};

export default ActionBtns;
