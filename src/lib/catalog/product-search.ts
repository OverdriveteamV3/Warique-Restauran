import type { Category, Product } from "@/types/catalog";

/** Single haystack for menu/product search — use everywhere products are filtered by query. */
export function buildProductSearchHaystack(product: Product, category?: Category | null): string {
  const modifierText = product.modifierGroups.flatMap((group) => [
    group.name,
    ...group.options.map((option) => option.name),
  ]);

  return [
    product.name,
    product.shortDescription,
    product.description,
    product.slug,
    product.categorySlug,
    product.categorySlug.replaceAll("-", " "),
    category?.name,
    category?.description,
    ...product.ingredients,
    ...product.dietaryTags,
    ...modifierText,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

export function productMatchesSearchQuery(
  product: Product,
  query: string,
  category?: Category | null,
): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return buildProductSearchHaystack(product, category).includes(q);
}

export function normalizeSearchQuery(query: string) {
  return query.trim().toLowerCase();
}

export function hasActiveProductSearch(query: string) {
  return normalizeSearchQuery(query).length > 0;
}