"use client";

import { Check, Eye, EyeOff, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import {
  moderateMenuItem,
  updateApproveStatus,
  updateRejectStatus,
} from "@/lib/actions/menuitems";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { IMenuItem, MenuItemStatus } from "@/types/menuItem.type";
import DeleteMenuItemsDialog from "./DeleteMenuItemsDialog";

interface MenuItemRowActionsProps {
  item: IMenuItem;
}

const MenuItemRowActions = ({ item }: MenuItemRowActionsProps) => {
  const status: MenuItemStatus = item.status ?? "pending";
  const name = item.itemName;
  const id = item._id;
  const isActive = item.active === true;

  const router = useRouter();
  const { t } = useLanguage();
  const [isPending, startTransition] = useTransition();

  const run = (
    action: () => Promise<unknown>,
    successMsg: string,
    errorMsg: string,
  ) =>
    startTransition(async () => {
      try {
        await action();
        toast.success(successMsg);
        router.refresh();
      } catch (error) {
        console.error(errorMsg, error);
        toast.error(error instanceof Error ? t(error.message) : errorMsg);
      }
    });

  return (
    <div className="flex items-center justify-end gap-1.5">
      {status === "pending" && (
        <>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isPending}
            aria-label={t("Approve {name}", { name })}
            className="border-success/40 text-success hover:bg-success/10 hover:text-success"
            onClick={() =>
              run(
                () => updateApproveStatus(id),
                t("Item approved"),
                t("Approve failed"),
              )
            }
          >
            <Check aria-hidden="true" />
            {t("Approve")}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isPending}
            aria-label={t("Reject {name}", { name })}
            className="border-warning/40 text-warning hover:bg-warning/10 hover:text-warning"
            onClick={() =>
              run(
                () => updateRejectStatus(id),
                t("Item rejected"),
                t("Reject failed"),
              )
            }
          >
            <X aria-hidden="true" />
            {t("Reject")}
          </Button>
        </>
      )}

      {/* Admin শুধু approved item এর active/inactive বদলাতে পারে */}
      {status === "approved" && isActive && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isPending}
          aria-label={t("Make {name} inactive", { name })}
          className="text-muted-foreground hover:text-foreground"
          onClick={() =>
            run(
              () => moderateMenuItem(id, "inactive"),
              t("Item is now inactive"),
              t("Make inactive failed"),
            )
          }
        >
          <EyeOff aria-hidden="true" />
          {t("Make Inactive")}
        </Button>
      )}

      {status === "approved" && !isActive && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isPending}
          aria-label={t("Make {name} active", { name })}
          className="border-success/40 text-success hover:bg-success/10 hover:text-success"
          onClick={() =>
            run(
              () => moderateMenuItem(id, "approved"),
              t("Item is now active"),
              t("Make active failed"),
            )
          }
        >
          <Eye aria-hidden="true" />
          {t("Make Active")}
        </Button>
      )}

      <DeleteMenuItemsDialog isPending={isPending} item={item} />
    </div>
  );
};

export default MenuItemRowActions;
