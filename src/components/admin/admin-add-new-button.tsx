"use client";

import { Plus } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useI18n } from "@/components/i18n/locale-provider";

const addParamBySection: Record<string, string> = {
  menu: "item",
  categories: "category",
};

export function AdminAddNewButton({ section }: { section: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useI18n();

  return (
    <button
      type="button"
      onClick={() => {
        const add = addParamBySection[section];
        if (add) {
          router.push(`${pathname}?add=${add}`, { scroll: false });
          return;
        }
        router.push(`${pathname}?add=${section}`, { scroll: false });
      }}
      className="flex min-h-10 items-center gap-2 rounded-md bg-[#29231F] px-4 text-xs font-semibold text-white transition hover:bg-[#3E2723]"
    >
      <Plus size={14} />
      {t("admin.addNew")}
    </button>
  );
}