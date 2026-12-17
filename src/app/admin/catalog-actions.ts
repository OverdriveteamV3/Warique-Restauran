"use server";

import { randomUUID } from "node:crypto";
import fs from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/permissions/require-admin";
import { FEATURED_HOME_LIMIT } from "@/lib/catalog/constants";
import { VEGETARIAN_CATEGORY_SLUG, vegetarianTagsFromFlag } from "@/lib/catalog/dietary";
import {
  createCategoryInput,
  createProductInput,
  readCatalogOverrides,
  writeCatalogOverrides,
  type ProductPatch,
} from "@/lib/catalog/catalog-store";

async function requireLocalCatalogAdmin() {
  const access = await requireAdmin();
  if (!access) throw new Error("Unauthorized");
  if (access.client) throw new Error("Use Supabase-backed admin for this workspace.");
  return access;
}

function revalidateCatalogPaths() {
  revalidatePath("/");
  revalidatePath("/menu");
  revalidatePath("/order");
  revalidatePath("/admin/menu");
  revalidatePath("/api/catalog");
}

const patchSchema = z.object({
  productId: z.string().min(1),
  name: z.string().min(1).max(120).optional(),
  description: z.string().max(2000).optional(),
  shortDescription: z.string().max(400).optional(),
  basePriceCents: z.number().int().min(0).max(1_000_000).optional(),
  imageUrl: z.string().max(500).optional(),
  isAvailable: z.boolean().optional(),
  categorySlug: z.string().max(80).optional(),
  isVegetarian: z.boolean().optional(),
});

export async function patchCatalogProduct(raw: z.infer<typeof patchSchema>) {
  const parsed = patchSchema.safeParse(raw);
  if (!parsed.success) throw new Error("Invalid product update");

  await requireLocalCatalogAdmin();
  const overrides = await readCatalogOverrides();
  const { productId, isVegetarian, ...fields } = parsed.data;
  const existing = overrides.productPatches[productId] ?? {};
  const patch: ProductPatch = { ...existing, ...fields };
  if (isVegetarian !== undefined) {
    patch.dietaryTags = vegetarianTagsFromFlag(isVegetarian);
  }

  overrides.productPatches[parsed.data.productId] = patch;
  await writeCatalogOverrides(overrides);
  revalidateCatalogPaths();
  return { success: true };
}

export async function setFeaturedSlugs(slugs: string[]) {
  await requireLocalCatalogAdmin();
  const unique = [...new Set(slugs.filter(Boolean))].slice(0, FEATURED_HOME_LIMIT);
  const overrides = await readCatalogOverrides();
  overrides.featuredSlugs = unique;
  await writeCatalogOverrides(overrides);
  revalidateCatalogPaths();
  return { success: true };
}

export async function addCatalogCategory(formData: FormData) {
  await requireLocalCatalogAdmin();
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  let image = String(formData.get("image") ?? "").trim();
  const file = formData.get("imageFile");
  if (file instanceof File && file.size > 0) {
    image = await saveCatalogImage(file, "categories");
  }
  if (!name || !description || !image) throw new Error("Name, description, and image are required.");
  await createCategoryInput({ name, description, image });
  revalidateCatalogPaths();
  return { success: true };
}

export async function addCatalogProduct(formData: FormData) {
  await requireLocalCatalogAdmin();
  const name = String(formData.get("name") ?? "").trim();
  const categorySlug = String(formData.get("categorySlug") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const price = Number(formData.get("price"));
  const file = formData.get("imageFile");
  if (!name || !categorySlug || !description || !Number.isFinite(price)) {
    throw new Error("Fill in name, category, description, and price.");
  }
  if (!(file instanceof File) || file.size === 0) throw new Error("Upload a product photo.");
  const imageUrl = await saveCatalogImage(file, "products");
  const isVegetarian =
    formData.get("vegetarian") === "on" || categorySlug === VEGETARIAN_CATEGORY_SLUG;
  await createProductInput({
    name,
    categorySlug,
    description,
    basePriceCents: Math.round(price * 100),
    imageUrl,
    isVegetarian,
  });
  revalidateCatalogPaths();
  return { success: true };
}

export async function uploadProductImage(productId: string, formData: FormData) {
  await requireLocalCatalogAdmin();
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) throw new Error("Choose an image file.");
  const imageUrl = await saveCatalogImage(file, "products");
  const overrides = await readCatalogOverrides();
  overrides.productPatches[productId] = {
    ...(overrides.productPatches[productId] ?? {}),
    imageUrl,
  };
  await writeCatalogOverrides(overrides);
  revalidateCatalogPaths();
  return { success: true, imageUrl };
}

async function saveCatalogImage(file: File, folder: "products" | "categories") {
  const allowed = new Set(["image/jpeg", "image/png", "image/webp"]);
  if (!allowed.has(file.type) || file.size > 10 * 1024 * 1024) {
    throw new Error("Use a JPEG, PNG, or WebP image under 10 MB.");
  }
  const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const filename = `${randomUUID()}.${extension}`;
  const relative = `/demo/${folder}/${filename}`;
  const absolute = path.join(process.cwd(), "public", "demo", folder, filename);
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(absolute, buffer);
  return relative;
}