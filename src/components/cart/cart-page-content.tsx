"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { products as seedProducts } from "@/config/demo-data";
import type { Product } from "@/types/catalog";
import { demoBusiness } from "@/config/business";
import { CartLineCard } from "@/components/cart/cart-line-card";
import { CartOrderSummary } from "@/components/cart/cart-order-summary";
import { useI18n } from "@/components/i18n/locale-provider";
import { localizeProducts } from "@/i18n/localize-catalog";
import { useCart } from "@/stores/cart-store";
import { quoteCart } from "@/services/catalog/pricing";
import { formatMoney } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function CartPageContent() {
  const { locale, t } = useI18n();
  const { lines, updateQuantity, removeLine } = useCart();
  const [products, setProducts] = useState<Product[]>(seedProducts);

  useEffect(() => {
    fetch("/api/catalog")
      .then((response) => response.json())
      .then((data: { products?: Product[] }) => {
        if (data.products?.length) setProducts(data.products);
      })
      .catch(() => undefined);
  }, []);

  const localizedProducts = useMemo(() => localizeProducts(products, locale), [products, locale]);
  const quote = useMemo(
  () => (lines.length ? quoteCart(lines, localizedProducts, demoBusiness.tax.rateBasisPoints) : null),
    [lines, localizedProducts],
  );

  const summaryLabels = useMemo(
    () => ({
      title: t("cart.orderSummary"),
      subtotal: t("cart.subtotal"),
      tax: t("cart.tax"),
      total: t("cart.total"),
      note: t("cart.summaryNote"),
      checkout: t("cart.checkout"),
      continueShopping: t("cart.continueShopping"),
    }),
    [t],
  );

  if (!lines.length || !quote) {
    return (
      <div className="rounded-2xl border border-dashed border-[#E9E0D4] bg-[#FAF9F6] py-16 text-center">
        <p className="font-serif text-3xl text-[#3E2723]">{t("cart.emptyPageTitle")}</p>
        <Button asChild className="mt-6" variant="accent">
          <Link href="/menu">{t("cart.browseMenu")}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 xl:gap-14">
      <div className="space-y-4">
        {quote.items.map((item) => (
          <CartLineCard
            key={item.key}
            product={item.product}
            modifiers={item.modifiers}
            quantity={item.quantity}
            unitPriceCents={item.unitPriceCents}
            lineTotalCents={item.lineTotalCents}
            instructions={item.instructions}
            asPreparedLabel={t("common.asPrepared")}
            decreaseLabel={t("cart.decrease", { name: item.product.name })}
            increaseLabel={t("cart.increase", { name: item.product.name })}
            removeAriaLabel={t("cart.removeItem", { name: item.product.name })}
            removeText={t("cart.remove")}
            eachText={t("cart.each", { price: formatMoney(item.unitPriceCents) })}
            onDecrease={() => updateQuantity(item.key, item.quantity - 1)}
            onIncrease={() => updateQuantity(item.key, item.quantity + 1)}
            onRemove={() => removeLine(item.key)}
          />
        ))}
      </div>
      <CartOrderSummary
        subtotalCents={quote.subtotalCents}
        taxCents={quote.taxCents}
        totalCents={quote.totalCents}
        labels={summaryLabels}
      />
    </div>
  );
}