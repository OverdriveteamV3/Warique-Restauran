"use client";

import type { Product, SelectedModifier } from "@/types/catalog";
import { cn } from "@/lib/utils";

export function getModifierLabels(product: Product, modifiers: SelectedModifier[]) {
  return modifiers
    .map((selection) => {
      const group = product.modifierGroups.find((item) => item.id === selection.groupId);
      return group?.options.find((option) => option.id === selection.optionId)?.name;
    })
    .filter((name): name is string => Boolean(name));
}

export function CartModifierChips({
  labels,
  fallback,
  className,
}: {
  labels: string[];
  fallback?: string;
  className?: string;
}) {
  if (!labels.length) {
    return fallback ? <p className={cn("text-[11px] leading-snug text-muted-foreground", className)}>{fallback}</p> : null;
  }

  return (
    <ul className={cn("mt-2 flex flex-wrap gap-1.5", className)}>
      {labels.map((label) => (
        <li
          key={label}
          className="rounded-full border border-[#E9E0D4]/90 bg-[#FAF6EF] px-2.5 py-0.5 text-[10px] font-medium leading-snug text-[#5C534C]"
        >
          {label}
        </li>
      ))}
    </ul>
  );
}