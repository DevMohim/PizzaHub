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

type BusyAction = "accept" | "reject" | "ship" | null;

const ActionBtns = ({ order }: { order: IOrder }) => {
  const router = useRouter();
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
      toast.error(error instanceof Error ? error.message : fallbackError);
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
            run("reject", updateRejectOrder, "Order rejected", "Failed to reject order")
          }
          disabled={busy !== null}
        >
          <XCircle aria-hidden="true" />
          {busy === "reject" ? "Rejecting..." : "Reject"}
        </Button>
        <Button
          type="button"
          size="sm"
          className="cursor-pointer bg-(image:--gradient-primary) text-white hover:opacity-90"
          onClick={() =>
            run("accept", updateAcceptedOrder, "Order approved", "Failed to approve order")
          }
          disabled={busy !== null}
        >
          <CookingPot aria-hidden="true" />
          {busy === "accept" ? "Approving..." : "Approve"}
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
          run("ship", updateShippedOrder, "Order marked as shipped", "Failed to mark as shipped")
        }
        disabled={busy !== null}
      >
        <Truck aria-hidden="true" />
        {busy === "ship" ? "Shipping..." : "Mark as Shipped"}
      </Button>
    );
  }

  // shipped → delivered (customer's action), rejected, cancelled: nothing to do
  return null;
};

export default ActionBtns;
