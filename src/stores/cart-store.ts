"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine, SelectedModifier } from "@/types/catalog";

interface CartState {
  businessId: string;
  lines: CartLine[];
  isOpen: boolean;
  lastAddedKey?: string;
  setOpen: (open: boolean) => void;
  addLine: (line: Omit<CartLine, "key">) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeLine: (key: string) => void;
  clear: () => void;
}

export function cartLineKey(productId: string, modifiers: SelectedModifier[], instructions: string) {
  const selection = [...modifiers].sort((a, b) => `${a.groupId}${a.optionId}`.localeCompare(`${b.groupId}${b.optionId}`));
  return `${productId}:${JSON.stringify(selection)}:${instructions.trim()}`;
}

export const useCart = create<CartState>()(persist((set) => ({
  businessId: "00000000-0000-4000-8000-000000000001",
  lines: [], isOpen: false,
  setOpen: (isOpen) => set({ isOpen }),
  addLine: (line) => set((state) => {
    if (line.productId && state.businessId !== "00000000-0000-4000-8000-000000000001") return { lines: [] };
    const key = cartLineKey(line.productId, line.modifiers, line.instructions);
    const existing = state.lines.find((item) => item.key === key);
    return {
      lines: existing ? state.lines.map((item) => item.key === key ? { ...item, quantity: item.quantity + line.quantity } : item) : [...state.lines, { ...line, key }],
      isOpen: true, lastAddedKey: key,
    };
  }),
  updateQuantity: (key, quantity) => set((state) => ({ lines: quantity < 1 ? state.lines.filter((line) => line.key !== key) : state.lines.map((line) => line.key === key ? { ...line, quantity: Math.min(99, quantity) } : line) })),
  removeLine: (key) => set((state) => ({ lines: state.lines.filter((line) => line.key !== key) })),
  clear: () => set({ lines: [] }),
}), { name: "overdrive-cart:00000000-0000-4000-8000-000000000001", partialize: (state) => ({ businessId: state.businessId, lines: state.lines }) }));
