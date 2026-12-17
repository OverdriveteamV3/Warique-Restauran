"use client";

import Link from "next/link";
import { Coffee, Croissant, Egg, LayoutGrid, Leaf, UtensilsCrossed } from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/components/i18n/locale-provider";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/catalog";

type FilterItem = {
  slug: string;
  label: string;
  Icon: typeof Croissant;
  iconClass: string;
};

const filterItems: FilterItem[] = [
  { slug: "pastries", label: "Pastries", Icon: Croissant, iconClass: "text-[#C4693E]" },
  { slug: "breakfast", label: "Breakfast", Icon: Egg, iconClass: "text-[#D18B2C]" },
  { slug: "coffee", label: "Coffee", Icon: Coffee, iconClass: "text-[#6B4226]" },
  { slug: "matcha", label: "Matcha", Icon: Leaf, iconClass: "text-[#5F7D52]" },
  { slug: "lunch", label: "Food", Icon: UtensilsCrossed, iconClass: "text-[#9B4D4D]" },
];

function CategoryPill({
  label,
  Icon,
  iconClass,
  active,
  onClick,
  href,
}: {
  label: string;
  Icon: typeof Croissant;
  iconClass: string;
  active: boolean;
  onClick?: () => void;
  href?: string;
}) {
  const className = cn(
    "inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-full px-5 text-[15px] font-medium transition-colors",
    active ? "bg-foreground text-white shadow-sm" : "bg-[#F3E8D8]/90 text-foreground hover:bg-[#EBDFCC]",
  );

  const icon = (
    <Icon
      size={20}
      strokeWidth={1.85}
      className={cn("shrink-0", active ? "text-white" : iconClass)}
      aria-hidden
    />
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={className}>
        {icon}
        {label}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {icon}
      {label}
    </button>
  );
}

export function HomeCategoryFilters({ categories }: { categories: Category[] }) {
  const { t } = useI18n();
  const [active, setActive] = useState<string>("all");
  const bySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));

  const resolved = filterItems
    .map((item) => {
      const category = bySlug[item.slug];
      if (!category) return null;
      return { ...item, label: category.name, href: `/menu/${category.slug}` };
    })
    .filter(Boolean) as Array<FilterItem & { href: string }>;

  const pills = (
    <>
      <CategoryPill
        label={t("pages.menu.all")}
        Icon={LayoutGrid}
        iconClass="text-foreground"
        active={active === "all"}
        onClick={() => setActive("all")}
      />
      {resolved.map((item) => (
        <CategoryPill
          key={item.slug}
          label={item.label}
          Icon={item.Icon}
          iconClass={item.iconClass}
          active={active === item.slug}
          href={item.href}
          onClick={() => setActive(item.slug)}
        />
      ))}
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