"use client";

import Link from "next/link";
import { formatMoney } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CartOrderSummaryProps = {
  subtotalCents: number;
  taxCents: number;
  totalCents: number;
  labels: {
    title: string;
    subtotal: string;
    tax: string;
    total: string;
    note: string;
    checkout: string;
    continueShopping: string;
  };
  onCheckoutClick?: () => void;
  className?: string;
  sticky?: boolean;
  showTitle?: boolean;
};

export function CartOrderSummary({
  subtotalCents,
  taxCents,
  totalCents,
  labels,
  onCheckoutClick,
  className,
  sticky = true,
  showTitle = true,
}: CartOrderSummaryProps) {
  return (
    <aside
      className={cn(
        "rounded-2xl border border-[#E9E0D4]/80 bg-[#FAF9F6] p-5 shadow-[0_12px_40px_-28px_rgba(62,39,35,0.28)] sm:p-6",
        sticky && "lg:sticky lg:top-24",
        className,
      )}
    >
      {showTitle && <h2 className="font-serif text-2xl text-[#3E2723] sm:text-3xl">{labels.title}</h2>}
      <dl className={cn("space-y-2.5 text-sm", showTitle ? "mt-5" : "mt-0")}>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">{labels.subtotal}</dt>
          <dd className="font-medium tabular-nums">{formatMoney(subtotalCents)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">{labels.tax}</dt>
          <dd className="tabular-nums text-muted-foreground">{formatMoney(taxCents)}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-[#E9E0D4]/80 pt-3 text-base font-semibold text-[#3E2723]">
          <dt>{labels.total}</dt>
          <dd className="tabular-nums">{formatMoney(totalCents)}</dd>
        </div>
      </dl>
      <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">{labels.note}</p>
      <Button asChild className="mt-5 w-full" size="large">
        <Link href="/checkout" onClick={onCheckoutClick}>
          {labels.checkout}
        </Link>
      </Button>
      <Button asChild variant="link" className="mt-3 w-full text-[13px]">
        <Link href="/menu" onClick={onCheckoutClick}>
          {labels.continueShopping}
        </Link>
      </Button>
    </aside>
  );
}