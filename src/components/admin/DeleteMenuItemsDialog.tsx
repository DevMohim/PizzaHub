"use client";

import { Trash2, Trash2Icon } from "lucide-react";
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
import { Button } from "@/components/ui/button";
import { IMenuItem } from "@/types/menuItem.type";
import { deleteMenuItem } from "@/lib/actions/menuitems";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const DeleteMenuItemsDialog = ({isPending , item} : {isPending: boolean , item:IMenuItem}) => {
   const router = useRouter()
   const { t } = useLanguage()


   const handleMenuDelete = async() =>{
      try {
        await deleteMenuItem(item._id as string);
        toast.success(t('Item delete successfully'))
        router.refresh()
      } catch (error) {
        console.error("Failed to delete menu item:", error);
      }
   }
  return (
    <>
      <AlertDialog>
        <AlertDialogTrigger
          render={
            <Button
              type="button"
              variant="destructive"
              size="sm"
              disabled={isPending}
            >
              <Trash2 aria-hidden="true" />
              {t("Delete")}
            </Button>
          }
        />
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive cursor-pointer">
              <Trash2Icon />
            </AlertDialogMedia>
            <AlertDialogTitle>{t("Delete chat?")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("This will permanently delete this menu item from your database.")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel variant="outline" className='cursor-pointer'>{t("Cancel")}</AlertDialogCancel>
            <AlertDialogAction variant="destructive" className='cursor-pointer' onClick={handleMenuDelete}>{t("Confirm")}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default DeleteMenuItemsDialog;
