"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type CartQuantityStepperProps = {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
  decreaseLabel: string;
  increaseLabel: string;
  size?: "sm" | "md";
  className?: string;
};

export function CartQuantityStepper({
  quantity,
  onDecrease,
  onIncrease,
  decreaseLabel,
  increaseLabel,
  size = "md",
  className,
}: CartQuantityStepperProps) {
  const btn = size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const text = size === "sm" ? "text-xs" : "text-sm";

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-[#E9E0D4] bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]",
        className,
      )}
    >
      <button
        type="button"
        className={cn("flex items-center justify-center rounded-l-full text-foreground/80 transition hover:bg-[#F4F2EE]", btn)}
        onClick={onDecrease}
        aria-label={decreaseLabel}
      >
        <Minus size={size === "sm" ? 12 : 14} />
      </button>
      <span className={cn("min-w-[2rem] text-center font-semibold tabular-nums", text)}>{quantity}</span>
      <button
        type="button"
        className={cn("flex items-center justify-center rounded-r-full text-foreground/80 transition hover:bg-[#F4F2EE]", btn)}
        onClick={onIncrease}
        aria-label={increaseLabel}
      >
        <Plus size={size === "sm" ? 12 : 14} />
      </button>
    </div>
  );
}