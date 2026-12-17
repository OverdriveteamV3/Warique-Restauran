export interface ModifierOption {
  id: string;
  name: string;
  priceCents: number;
}

export interface ModifierGroup {
  id: string;
  name: string;
  required: boolean;
  minimum: number;
  maximum: number;
  options: ModifierOption[];
}

export interface Category {
  id: string;
  businessId: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  sortOrder: number;
}

export interface Product {
  id: string;
  businessId: string;
  categoryId: string;
  categorySlug: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  basePriceCents: number;
  imageUrl: string;
  gallery: string[];
  ingredients: string[];
  allergens: string[];
  dietaryTags: string[];
  isFeatured: boolean;
  isSeasonal: boolean;
  isAvailable: boolean;
  trackInventory: boolean;
  inventoryQuantity: number | null;
  sortOrder: number;
  modifierGroups: ModifierGroup[];
  demo: boolean;
}

export interface SelectedModifier {
  groupId: string;
  optionId: string;
}

export interface CartLine {
  key: string;
  productId: string;
  quantity: number;
  modifiers: SelectedModifier[];
  instructions: string;
}
