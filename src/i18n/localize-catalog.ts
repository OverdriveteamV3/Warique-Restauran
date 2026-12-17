import type { Locale } from "@/i18n/config";
import { catalogEs } from "@/i18n/locales/catalog-es";
import type { Category, ModifierGroup, Product } from "@/types/catalog";

function localizeModifierGroup(group: ModifierGroup, locale: Locale): ModifierGroup {
  if (locale === "en") return group;
  const groupName = catalogEs.modifiers[group.id as keyof typeof catalogEs.modifiers];
  return {
    ...group,
    name: groupName ?? group.name,
    options: group.options.map((option) => ({
      ...option,
      name: catalogEs.options[option.id as keyof typeof catalogEs.options] ?? option.name,
    })),
  };
}

export function localizeCategory(category: Category, locale: Locale): Category {
  if (locale === "en") return category;
  const row = catalogEs.categories[category.slug as keyof typeof catalogEs.categories];
  if (!row) return category;
  return {
    ...category,
    name: row.name ?? category.name,
    description: row.description ?? category.description,
  };
}

export function localizeProduct(product: Product, locale: Locale): Product {
  if (locale === "en") return product;
  const row = catalogEs.products[product.slug as keyof typeof catalogEs.products];
  const modifierGroups = product.modifierGroups.map((group) => localizeModifierGroup(group, locale));
  if (!row) return { ...product, modifierGroups };
  const description = "description" in row && row.description ? row.description : product.description;
  return {
    ...product,
    name: row.name ?? product.name,
    description,
    shortDescription: description ?? product.shortDescription,
    modifierGroups,
  };
}

export function localizeCategories(categories: Category[], locale: Locale) {
  return categories.map((category) => localizeCategory(category, locale));
}

export function localizeProducts(products: Product[], locale: Locale) {
  return products.map((product) => localizeProduct(product, locale));
}