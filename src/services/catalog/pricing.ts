import type { CartLine, Product, SelectedModifier } from "@/types/catalog";

export class ModifierValidationError extends Error {}

export function validateModifiers(product: Product, selected: SelectedModifier[]) {
  const allowedGroups = new Set(product.modifierGroups.map((group) => group.id));
  const unknown = selected.some((item) => !allowedGroups.has(item.groupId) || !product.modifierGroups.find((group) => group.id === item.groupId)?.options.some((option) => option.id === item.optionId));
  if (unknown || new Set(selected.map((item) => item.groupId)).size !== selected.length && product.modifierGroups.some((group) => group.maximum === 1)) throw new ModifierValidationError("Invalid modifier selection");
  for (const group of product.modifierGroups) {
    const count = selected.filter((item) => item.groupId === group.id).length;
    if (count < group.minimum || count > group.maximum) throw new ModifierValidationError(`${group.name} requires between ${group.minimum} and ${group.maximum} selections`);
  }
}

export function unitPrice(product: Product, modifiers: SelectedModifier[]) {
  validateModifiers(product, modifiers);
  return product.basePriceCents + modifiers.reduce((sum, selection) => {
    const group = product.modifierGroups.find((item) => item.id === selection.groupId);
    return sum + (group?.options.find((item) => item.id === selection.optionId)?.priceCents ?? 0);
  }, 0);
}

export function defaultModifiers(product: Product): SelectedModifier[] {
  return product.modifierGroups.filter((group) => group.required).map((group) => ({ groupId: group.id, optionId: group.options[0].id }));
}

export function quoteCart(lines: CartLine[], products: Product[], taxBasisPoints: number, deliveryCents = 0, discountCents = 0, tipCents = 0) {
  if (lines.some((line) => !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 99)) throw new Error("Invalid cart quantity");
  const items = lines.map((line) => {
    const product = products.find((item) => item.id === line.productId);
    if (!product || !product.isAvailable || product.demo !== true) throw new Error("A product is no longer available");
    const unitPriceCents = unitPrice(product, line.modifiers);
    return { ...line, product, unitPriceCents, lineTotalCents: unitPriceCents * line.quantity };
  });
  const subtotalCents = items.reduce((sum, item) => sum + item.lineTotalCents, 0);
  const safeDiscount = Math.min(subtotalCents, Math.max(0, discountCents));
  const taxCents = Math.round((subtotalCents - safeDiscount) * taxBasisPoints / 10000);
  return { items, subtotalCents, discountCents: safeDiscount, deliveryCents, taxCents, tipCents, totalCents: subtotalCents - safeDiscount + deliveryCents + taxCents + tipCents };
}
