"use client";

import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import type { Product, SelectedModifier } from "@/types/catalog";
import { defaultModifiers, unitPrice } from "@/services/catalog/pricing";
import { useI18n } from "@/components/i18n/locale-provider";
import { CartQuantityStepper } from "@/components/cart/cart-quantity-stepper";
import { useCart } from "@/stores/cart-store";
import { formatMoney } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const cardClass =
  "rounded-2xl border border-[#E9E0D4]/80 bg-white p-4 shadow-[0_10px_36px_-28px_rgba(62,39,35,0.28)] sm:p-5";

export function ProductCustomizer({ product }: { product: Product }) {
  const { t } = useI18n();
  const [selected, setSelected] = useState<SelectedModifier[]>(defaultModifiers(product));
  const [quantity, setQuantity] = useState(1);
  const [instructions, setInstructions] = useState("");
  const [added, setAdded] = useState(false);
  const addLine = useCart((state) => state.addLine);
  const price = useMemo(() => unitPrice(product, selected), [product, selected]);

  function choose(groupId: string, optionId: string, multiple: boolean) {
    setSelected((current) =>
      multiple
        ? current.some((item) => item.groupId === groupId && item.optionId === optionId)
          ? current.filter((item) => !(item.groupId === groupId && item.optionId === optionId))
          : [...current, { groupId, optionId }]
        : [...current.filter((item) => item.groupId !== groupId), { groupId, optionId }],
    );
  }

  function add() {
    addLine({ productId: product.id, modifiers: selected, quantity, instructions });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="space-y-4">
      {product.modifierGroups.map((group) => (
        <section key={group.id} className={cardClass}>
          <header className="mb-3 flex items-start justify-between gap-2 border-b border-[#E9E0D4]/60 pb-3">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#3E2723]">
                {group.name}
                {group.required && <span className="text-error"> *</span>}
              </h3>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                {group.required ? t("product.chooseOne") : t("product.optional")}
              </p>
            </div>
          </header>
          <div className={cn("grid gap-2", group.options.length > 3 ? "sm:grid-cols-2" : "grid-cols-1")}>
            {group.options.map((option) => {
              const checked = selected.some((item) => item.groupId === group.id && item.optionId === option.id);
              const multi = group.maximum > 1;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => choose(group.id, option.id, multi)}
                  className={cn(
                    "flex min-h-[3.25rem] w-full items-center justify-between gap-3 rounded-xl border-2 px-3.5 py-2.5 text-left text-sm transition",
                    checked
                      ? "border-accent bg-accent/10 shadow-[0_4px_14px_-8px_rgba(223,163,43,0.65)]"
                      : "border-transparent bg-[#F4F2EE]/85 hover:border-[#E9E0D4]",
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center border-2 transition",
                        multi ? "rounded-md" : "rounded-full",
                        checked ? "border-accent bg-accent text-foreground" : "border-[#C9B9A8] bg-white",
                      )}
                      aria-hidden
                    >
                      {checked && <Check size={12} strokeWidth={3} />}
                    </span>
                    <span className="font-medium leading-snug text-foreground">{option.name}</span>
                  </span>
                  <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                    {option.priceCents ? `+${formatMoney(option.priceCents)}` : t("product.included")}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ))}

      <section className={cardClass}>
        <label htmlFor="instructions" className="block font-serif text-lg font-semibold text-[#3E2723]">
          {t("product.instructions")}{" "}
          <span className="font-sans text-xs font-normal text-muted-foreground">{t("product.instructionsOptional")}</span>
        </label>
        <textarea
          id="instructions"
          value={instructions}
          onChange={(event) => setInstructions(event.target.value.slice(0, 240))}
          rows={3}
          placeholder={t("product.instructionsPlaceholder")}
          className="mt-3 w-full resize-none rounded-xl border border-[#E9E0D4] bg-[#FAF9F6] p-3.5 text-sm leading-relaxed placeholder:text-muted-foreground/65 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        />
        <p className="mt-1.5 text-right text-[10px] tabular-nums text-muted-foreground">{instructions.length}/240</p>
      </section>

      <div className="sticky bottom-0 z-10 -mx-4 border-t border-[#E9E0D4]/80 bg-background/95 px-4 py-4 backdrop-blur-md sm:-mx-0 sm:rounded-2xl sm:border sm:px-5 lg:static lg:rounded-2xl lg:bg-[#FAF9F6] lg:shadow-[0_12px_40px_-28px_rgba(62,39,35,0.25)]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <CartQuantityStepper
            quantity={quantity}
            onDecrease={() => setQuantity(Math.max(1, quantity - 1))}
            onIncrease={() => setQuantity(Math.min(99, quantity + 1))}
            decreaseLabel={t("product.decreaseQty")}
            increaseLabel={t("product.increaseQty")}
            className="shrink-0 self-start sm:self-center"
          />
          <Button className="h-12 min-h-12 flex-1 text-[15px]" onClick={add} disabled={!product.isAvailable} variant="accent">
            {added ? (
              <>
                <Check size={16} strokeWidth={2.5} />
                {t("product.addedToBag")}
              </>
            ) : (
              t("product.addToBagTotal", { total: formatMoney(price * quantity) })
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}