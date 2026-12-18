"use client";

import Link from "next/link";
import { Cake, Drumstick, Fish, LayoutGrid, Salad, UtensilsCrossed } from "lucide-react";
import { usePathname } from "next/navigation";
import { useI18n } from "@/components/i18n/locale-provider";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/catalog";

type FilterItem = {
  slug: string;
  fallbackLabel: string;
  Icon: typeof Fish;
  iconClass: string;
};

/** Fixed homepage shortcuts — always shown (matches legacy café pill row). */
const filterItems: FilterItem[] = [
  { slug: "ceviches", fallbackLabel: "Ceviches", Icon: Fish, iconClass: "text-[#A33428]" },
  { slug: "appetizers", fallbackLabel: "Appetizers", Icon: Salad, iconClass: "text-[#344C38]" },
  { slug: "main-courses", fallbackLabel: "Mains", Icon: UtensilsCrossed, iconClass: "text-[#C46B32]" },
  { slug: "pollo-a-la-brasa", fallbackLabel: "Pollo", Icon: Drumstick, iconClass: "text-[#9B4D4D]" },
  { slug: "desserts", fallbackLabel: "Desserts", Icon: Cake, iconClass: "text-[#D6AC65]" },
];

function CategoryPill({
  label,
  Icon,
  iconClass,
  active,
  href,
}: {
  label: string;
  Icon: typeof Fish;
  iconClass: string;
  active: boolean;
  href: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-full px-5 text-[15px] font-medium transition-colors",
        active
          ? "bg-primary text-[#F6F1E7] shadow-sm"
          : "bg-surface-alt/90 text-foreground hover:bg-secondary",
      )}
      aria-current={active ? "page" : undefined}
    >
      <Icon
        size={20}
        strokeWidth={1.85}
        className={cn("shrink-0", active ? "text-[#F6F1E7]" : iconClass)}
        aria-hidden
      />
      {label}
    </Link>
  );
}

export function HomeCategoryFilters({ categories }: { categories: Category[] }) {
  const { t } = useI18n();
  const pathname = usePathname();
  const bySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));

  const isAll = pathname === "/menu" || pathname === "/";
  const activeSlug = pathname.startsWith("/menu/") ? pathname.replace("/menu/", "").split("/")[0] : null;

  const pills = (
    <>
      <CategoryPill
        label={t("pages.menu.all")}
        Icon={LayoutGrid}
        iconClass="text-foreground"
        active={isAll}
        href="/menu"
      />
      {filterItems.map((item) => {
        const label = bySlug[item.slug]?.name ?? item.fallbackLabel;
        return (
          <CategoryPill
            key={item.slug}
            label={label}
            Icon={item.Icon}
            iconClass={item.iconClass}
            active={activeSlug === item.slug}
            href={`/menu/${item.slug}`}
          />
        );
      })}
    </>
  );

  return (
    <>
      <div className="hidden flex-wrap items-center justify-center gap-2.5 md:flex">{pills}</div>
      <div className="-mx-1 flex gap-2.5 overflow-x-auto px-1 pb-1 md:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {pills}
      </div>
    </>
  );
}