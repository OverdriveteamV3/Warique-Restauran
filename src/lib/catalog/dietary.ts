import type { Product } from "@/types/catalog";

export const VEGETARIAN_TAG = "Vegetarian";
export const VEGETARIAN_CATEGORY_SLUG = "vegetarian";

export function isVegetarianProduct(product: Product) {
  return product.dietaryTags.includes(VEGETARIAN_TAG);
}

export function vegetarianTagsFromFlag(enabled: boolean): string[] {
  return enabled ? [VEGETARIAN_TAG] : [];
}

export function productMatchesMenuCategory(product: Product, categorySlug: string) {
  if (categorySlug === "all") return true;
  if (categorySlug === VEGETARIAN_CATEGORY_SLUG) return isVegetarianProduct(product);
  return product.categorySlug === categorySlug;
}

export function countProductsForCategory(products: Product[], categorySlug: string) {
  if (categorySlug === VEGETARIAN_CATEGORY_SLUG) {
    return products.filter(isVegetarianProduct).length;
  }
  return products.filter((product) => product.categorySlug === categorySlug).length;
}