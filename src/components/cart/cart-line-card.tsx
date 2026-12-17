"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import type { Product, SelectedModifier } from "@/types/catalog";
import { CartModifierChips, getModifierLabels } from "@/components/cart/cart-modifier-chips";
import { CartQuantityStepper } from "@/components/cart/cart-quantity-stepper";
import { formatMoney } from "@/lib/utils";
import { cn } from "@/lib/utils";

export type CartLineCardProps = {
  product: Product;
  modifiers: SelectedModifier[];
  quantity: number;
  unitPriceCents: number;
  lineTotalCents: number;
  instructions?: string;
  asPreparedLabel: string;
  decreaseLabel: string;
  increaseLabel: string;
  removeAriaLabel: string;
  removeText: string;
  eachText: string;
  onDecrease: () => void;
  onIncrease: () => void;
  onRemove: () => void;
  compact?: boolean;
  className?: string;
};

export function CartLineCard({
  product,
  modifiers,
  quantity,
  unitPriceCents,
  lineTotalCents,
  instructions,
  asPreparedLabel,
  decreaseLabel,
  increaseLabel,
  removeAriaLabel,
  removeText,
  eachText,
  onDecrease,
  onIncrease,
  onRemove,
  compact = false,
  className,
}: CartLineCardProps) {
  const modifierLabels = getModifierLabels(product, modifiers);
  const imageSize = compact ? 72 : 96;

  return (
    <article
      className={cn(
        "grid gap-4 rounded-2xl border border-[#E9E0D4]/75 bg-white p-3.5 shadow-[0_10px_36px_-28px_rgba(62,39,35,0.35)]",
        compact ? "grid-cols-[72px_1fr]" : "grid-cols-[96px_1fr] sm:grid-cols-[108px_1fr]",
        !compact && "p-4 sm:p-5",
        className,
      )}
    >
      <Link
        href={`/product/${product.slug}`}
        className={cn(
          "relative overflow-hidden rounded-xl bg-secondary",
          compact ? "aspect-[4/5]" : "aspect-[4/5] min-h-[108px]",
        )}
      >
        <Image
          src={product.imageUrl}
          alt=""
          fill
          sizes={`${imageSize}px`}
          className="object-cover"
        />
      </Link>
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/product/${product.slug}`} className="min-w-0 font-serif text-lg leading-snug hover:text-primary sm:text-xl">
            {product.name}
          </Link>
          <span className="shrink-0 text-sm font-semibold tabular-nums">{formatMoney(lineTotalCents)}</span>
        </div>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{eachText}</p>
        <CartModifierChips labels={modifierLabels} fallback={modifierLabels.length === 0 ? asPreparedLabel : undefined} />
        {instructions && (
          <p className="mt-2 rounded-lg bg-[#F4F2EE]/80 px-2.5 py-1.5 text-[10px] italic leading-snug text-muted-foreground">
            “{instructions}”
          </p>
        )}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <CartQuantityStepper
            quantity={quantity}
            onDecrease={onDecrease}
            onIncrease={onIncrease}
            decreaseLabel={decreaseLabel}
            increaseLabel={increaseLabel}
            size={compact ? "sm" : "md"}
          />
          <button
            type="button"
            onClick={onRemove}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-2 text-[11px] font-medium text-muted-foreground transition hover:bg-error/5 hover:text-error"
            aria-label={removeAriaLabel}
          >
            <Trash2 size={14} />
            <span className="hidden sm:inline">{removeText}</span>
          </button>
        </div>
      </div>
    </article>
  );
}