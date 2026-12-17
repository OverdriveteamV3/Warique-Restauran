"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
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

export function CartDrawer() {
  const { locale, t } = useI18n();
  const { lines, isOpen, setOpen, updateQuantity, removeLine } = useCart();
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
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
  const quote = mounted ? quoteCart(lines, localizedProducts, demoBusiness.tax.rateBasisPoints) : null;

  const summaryLabels = useMemo(
    () => ({
      title: t("cart.orderSummary"),
      subtotal: t("cart.subtotal"),
      tax: t("cart.tax"),
      total: t("cart.total"),
      note: t("cart.taxNote"),
      checkout: t("cart.checkout"),
      continueShopping: t("cart.continueShopping"),
    }),
    [t],
  );

  return (
    <Dialog.Root open={isOpen} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/45 data-[state=open]:animate-in data-[state=closed]:animate-out" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[min(100%,28rem)] flex-col bg-[#F4F2EE] shadow-xl focus:outline-none sm:max-w-md">
          <div className="flex h-[4.5rem] items-center justify-between border-b border-[#E9E0D4]/80 bg-[#FAF9F6] px-5">
            <Dialog.Title className="font-serif text-2xl text-[#3E2723]">{t("cart.title")}</Dialog.Title>
            <Dialog.Close
              className="flex h-10 w-10 items-center justify-center rounded-full text-foreground/70 transition hover:bg-[#F0EAE2]"
              aria-label={t("cart.close")}
            >
              <X size={20} />
            </Dialog.Close>
          </div>
          {!quote || quote.items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm">
                <ShoppingBag size={28} strokeWidth={1.25} className="text-[#8B8177]" />
              </div>
              <h3 className="mt-5 font-serif text-2xl text-[#3E2723]">{t("cart.emptyTitle")}</h3>
              <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">{t("cart.emptyBody")}</p>
              <Button asChild className="mt-6" variant="accent">
                <Link href="/menu" onClick={() => setOpen(false)}>
                  {t("common.exploreMenu")}
                </Link>
              </Button>
            </div>
          ) : (
            <>
              <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
                {quote.items.map((item) => (
                  <CartLineCard
                    key={item.key}
                    compact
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
              <div className="border-t border-[#E9E0D4]/80 bg-[#FAF9F6] p-4">
                <CartOrderSummary
                  sticky={false}
                  showTitle={false}
                  subtotalCents={quote.subtotalCents}
                  taxCents={quote.taxCents}
                  totalCents={quote.totalCents}
                  labels={summaryLabels}
                  onCheckoutClick={() => setOpen(false)}
                  className="border-0 bg-transparent p-0 shadow-none"
                />
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}