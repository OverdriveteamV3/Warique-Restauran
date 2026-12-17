import "server-only";

import { getFeaturedSlugs, getMergedCategories, getMergedProducts } from "@/lib/catalog/catalog-store";

export const catalogService = {
  async listProducts(category?: string) {
    const products = await getMergedProducts();
    return category ? products.filter((product) => product.categorySlug === category) : products;
  },
  async getProduct(slug: string) {
    const products = await getMergedProducts();
    return products.find((product) => product.slug === slug) ?? null;
  },
  async getFeatured() {
    const order = await getFeaturedSlugs();
    const products = await getMergedProducts();
    const featured = products.filter((product) => product.isFeatured);
    return order
      .map((slug) => featured.find((product) => product.slug === slug))
      .filter((product): product is NonNullable<typeof product> => Boolean(product));
  },
  async listCategories() {
    return getMergedCategories();
  },
};