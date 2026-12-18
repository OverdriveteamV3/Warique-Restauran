"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/catalog";
import { formatMoney } from "@/lib/utils";
import { AddToBagButton } from "@/components/products/add-to-bag-button";
import { isVegetarianProduct } from "@/lib/catalog/dietary";
import { useI18n } from "@/components/i18n/locale-provider";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  priority = false,
  elevated = false,
  compact = false,
}: {
  product: Product;
  priority?: boolean;
  elevated?: boolean;
  /** Tighter layout for homepage favorites carousel */
  compact?: boolean;
}) {
  const { t } = useI18n();
  return (
    <article className={cn("group min-w-0", elevated && (compact ? "card-elevated p-2" : "card-elevated p-3"))}>
      <Link
        href={`/product/${product.slug}`}
        className={cn(
          "relative block overflow-hidden rounded-xl bg-secondary md:rounded-2xl",
          compact ? "h-32 sm:h-36 md:h-[9.5rem]" : "aspect-square",
        )}
      >
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          priority={priority}
          quality={95}
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 23vw"
          className="image-zoom object-cover"
        />
        {product.isSeasonal && (
          <span className="absolute left-3 top-3 rounded-full bg-surface px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[.12em]">
            {t("product.seasonal")}
          </span>
        )}
        {isVegetarianProduct(product) && (
          <span className="absolute right-3 top-3 rounded-full border border-[#5C7352]/30 bg-[#FAF9F6]/95 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[.12em] text-[#5C7352]">
            {t("product.vegetarianBadge")}
          </span>
        )}
        {!product.isAvailable && (
          <span className="absolute inset-0 flex items-center justify-center bg-foreground/35 font-serif text-xl text-surface">
            {t("product.soldOut")}
          </span>
        )}
      </Link>
      <div className={cn(compact ? "pt-2" : "pt-3", elevated && "px-0.5 pb-0.5")}>
        <Link
          href={`/product/${product.slug}`}
          className={cn(
            "font-serif font-semibold leading-snug hover:text-primary",
            compact ? "text-[15px] line-clamp-1" : "text-lg",
          )}
        >
          {product.name}
        </Link>
        {!compact && (
          <p className="mt-1 line-clamp-2 text-[12px] leading-5 text-muted-foreground">{product.shortDescription}</p>
        )}
        <div className={cn("flex items-center justify-between gap-2", compact ? "mt-1.5" : "mt-3")}>
          <span className="text-sm font-semibold text-foreground">{formatMoney(product.basePriceCents)}</span>
          <div className="flex items-center gap-2">
            {!compact && product.modifierGroups.length > 0 && product.isAvailable && (
              <Link href={`/product/${product.slug}`} className="text-[11px] font-semibold text-muted-foreground underline-offset-2 hover:underline">
                {t("product.customize")}
              </Link>
            )}
            <AddToBagButton product={product} compact pill />
          </div>
        </div>
      </div>
    </article>
  );
}