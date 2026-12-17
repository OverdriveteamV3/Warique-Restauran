import { describe, expect, it } from "vitest";
import { products } from "@/config/demo-data";
import {
  defaultModifiers,
  quoteCart,
  unitPrice,
  validateModifiers,
  ModifierValidationError,
} from "@/services/catalog/pricing";
import { cartLineKey } from "@/stores/cart-store";

const chaufa = products.find((p) => p.name === "Arroz Chaufa")!;
const ceviche = products.find((p) => p.name === "Ceviche de Pescado")!;

describe("authoritative catalog pricing", () => {
  it("calculates base and modifier prices in integer cents", () => {
    const modifiers = [{ groupId: "chaufa-protein", optionId: "carne" }];
    expect(unitPrice(chaufa, modifiers)).toBe(1200 + 200);
  });

  it("rejects missing required modifiers", () => {
    expect(() => validateModifiers(chaufa, [])).toThrow(ModifierValidationError);
  });

  it("rejects unknown options and cross-product groups", () => {
    expect(() =>
      unitPrice(chaufa, [...defaultModifiers(chaufa), { groupId: "pollo-side", optionId: "maduros" }]),
    ).toThrow();
  });

  it("never accepts sold out items in a quote", () => {
    const sold = products.find((p) => !p.isAvailable)!;
    expect(() => quoteCart([{ key: "x", productId: sold.id, quantity: 1, modifiers: [], instructions: "" }], products, 887)).toThrow(
      "no longer available",
    );
  });

  it("recalculates totals and tax independently of client totals", () => {
    const quote = quoteCart(
      [{ key: "a", productId: ceviche.id, quantity: 2, modifiers: [], instructions: "" }],
      products,
      887,
    );
    expect(quote.subtotalCents).toBe(3000);
    expect(quote.taxCents).toBe(266);
    expect(quote.totalCents).toBe(3266);
  });

  it("caps discounts and rejects invalid quantities", () => {
    const line = { key: "a", productId: ceviche.id, quantity: 1, modifiers: [], instructions: "" };
    expect(quoteCart([line], products, 0, 0, 99999).totalCents).toBe(0);
    expect(() => quoteCart([{ ...line, quantity: 0 }], products, 0)).toThrow();
  });
});

describe("cart line identity", () => {
  it("merges equivalent selections regardless of order", () => {
    const mods = defaultModifiers(chaufa);
    expect(cartLineKey(chaufa.id, mods, "oat")).toBe(cartLineKey(chaufa.id, [...mods].reverse(), "oat"));
  });

  it("keeps instructions and distinct modifiers separate", () => {
    const mods = defaultModifiers(chaufa);
    expect(cartLineKey(chaufa.id, mods, "a")).not.toBe(cartLineKey(chaufa.id, mods, "b"));
  });
});