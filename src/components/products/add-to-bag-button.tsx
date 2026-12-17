"use client";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { defaultModifiers } from "@/services/catalog/pricing";
import { useCart } from "@/stores/cart-store";
import type { Product } from "@/types/catalog";
import { cn } from "@/lib/utils";

export function AddToBagButton({
  product,
  compact = false,
  pill = false,
}: {
  product: Product;
  compact?: boolean;
  pill?: boolean;
}) {
  const addLine = useCart((state) => state.addLine);
  if (!product.isAvailable) return <span className="text-xs text-muted-foreground">Sold out</span>;
  if (product.modifierGroups.length > 0 && compact && !pill) return null;

  if (pill) {
    return (
      <button
        type="button"
        aria-label={`Add ${product.name} to bag`}
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-foreground shadow-sm transition hover:brightness-105",
          !product.isAvailable && "opacity-45",
        )}
        onClick={() => addLine({ productId: product.id, quantity: 1, modifiers: defaultModifiers(product), instructions: "" })}
      >
        <Plus size={20} strokeWidth={2.5} />
      </button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="small"
      className="rounded-full px-0 text-primary hover:bg-transparent hover:text-foreground"
      onClick={() => addLine({ productId: product.id, quantity: 1, modifiers: defaultModifiers(product), instructions: "" })}
    >
      <Plus size={14} /> Add to bag
    </Button>
  );
}