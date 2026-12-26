'use client'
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
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const MenuDeleteDialog = ({item} : {item:IMenuItem}) => {
   const router = useRouter()
   const { t } = useLanguage();

   const handleDeleteMenu =async () => {
      try {
         await deleteMenuItem(item._id as string)
         toast.success(t('Item Deleted'))
         router.refresh()

      } catch (error) {
        const message = error instanceof Error ? t(error.message) : String(error)
        throw new Error(t('Delete failed: {message}', { message }))
      }
   }
  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button
            type="button"
            variant="destructive"
            size="icon"
            aria-label={t('Delete {item}', { item: item.itemName })}
            title={t("Delete item")}
            className="shrink-0 cursor-pointer"
          >
            <Trash2 />
          </Button>
        }
      />
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>{t("Delete menu?")}</AlertDialogTitle>
          <AlertDialogDescription>
            {t("This will permanently delete this menu from storage.")}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline" className='cursor-pointer'>{t("Cancel")}</AlertDialogCancel>
          <AlertDialogAction variant="destructive" className='cursor-pointer' onClick={handleDeleteMenu}>{t("Confirm")}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default MenuDeleteDialog;
