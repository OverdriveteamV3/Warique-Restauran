"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const moneyInputClass =
  "h-9 w-full min-w-0 rounded-md border border-[#E2DCD3] bg-[#FAFAF8] px-2.5 text-xs text-[#292722] outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#FFBF00]/30";

function parseDollars(raw: string): number | null {
  const cleaned = raw.replace(/[^\d.]/g, "");
  if (!cleaned || cleaned === ".") return null;
  const n = parseFloat(cleaned);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

function formatDollars(n: number): string {
  return n.toFixed(2);
}

function sanitizeMoneyTyping(raw: string): string {
  const next = raw.replace(/[^\d.]/g, "");
  const parts = next.split(".");
  if (parts.length <= 1) return next;
  return `${parts[0]}.${parts.slice(1).join("").slice(0, 2)}`;
}

type AdminMoneyFieldProps = {
  name: string;
  defaultValue?: number;
  required?: boolean;
  className?: string;
  inputClassName?: string;
  ariaLabel?: string;
  disabled?: boolean;
};

export function AdminMoneyField({
  name,
  defaultValue,
  required,
  className,
  inputClassName,
  ariaLabel = "Price",
  disabled,
}: AdminMoneyFieldProps) {
  const [display, setDisplay] = useState(
    defaultValue !== undefined ? formatDollars(defaultValue) : "",
  );

  const dollars = parseDollars(display);
  const hiddenValue = dollars !== null ? formatDollars(dollars) : "";

  return (
    <div className={cn("relative", className)}>
      {!disabled && <input type="hidden" name={name} value={hiddenValue} />}
      <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-[#7B7269]">
        $
      </span>
      <input
        type="text"
        inputMode="decimal"
        autoComplete="off"
        value={display}
        required={required && !disabled}
        disabled={disabled}
        onChange={(e) => setDisplay(sanitizeMoneyTyping(e.target.value))}
        onBlur={() => {
          const n = parseDollars(display);
          if (n !== null) setDisplay(formatDollars(n));
        }}
        placeholder="0.00"
        className={cn(moneyInputClass, "pl-6 tabular-nums", inputClassName)}
        aria-label={ariaLabel}
      />
    </div>
  );
}