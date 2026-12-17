"use client";

import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { ChevronDown, GripVertical, ImagePlus, Plus, Search, Star } from "lucide-react";
import type { Category, Product } from "@/types/catalog";
import {
  addCatalogCategory,
  addCatalogProduct,
  patchCatalogProduct,
  setFeaturedSlugs,
  uploadProductImage,
} from "@/app/admin/catalog-actions";
import { FEATURED_HOME_LIMIT } from "@/lib/catalog/constants";
import { useI18n } from "@/components/i18n/locale-provider";
import { formatMoney } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { countProductsForCategory, isVegetarianProduct } from "@/lib/catalog/dietary";
import { productMatchesSearchQuery } from "@/lib/catalog/product-search";
import { cn } from "@/lib/utils";
import { AdminMoneyField } from "@/components/admin/admin-money-field";

type Tab = "menu" | "categories" | "favorites";

const MENU_PAGE_SIZE = 15;

export function MenuDashboard({
  products,
  categories,
  featuredSlugs,
  defaultTab = "menu",
}: {
  products: Product[];
  categories: Category[];
  featuredSlugs: string[];
  defaultTab?: Tab;
}) {
  const { t } = useI18n();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const addProductRef = useRef<HTMLDetailsElement>(null);
  const addCategoryRef = useRef<HTMLDivElement>(null);
  const [addProductOpen, setAddProductOpen] = useState(false);
  const [tab, setTab] = useState<Tab>(defaultTab);
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [draftFeatured, setDraftFeatured] = useState(featuredSlugs);
  const [savingFeatured, setSavingFeatured] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [menuPage, setMenuPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim();

    return products.filter((product) => {
      const category = categories.find((item) => item.slug === product.categorySlug);
      const matchesCategory =
        q.length > 0 || categoryFilter === "all" || product.categorySlug === categoryFilter;

      if (!matchesCategory) return false;
      return productMatchesSearchQuery(product, query, category);
    });
  }, [products, categories, query, categoryFilter]);

  const menuPageCount = Math.max(1, Math.ceil(filtered.length / MENU_PAGE_SIZE));

  const paginatedMenu = useMemo(() => {
    const start = (menuPage - 1) * MENU_PAGE_SIZE;
    return filtered.slice(start, start + MENU_PAGE_SIZE);
  }, [filtered, menuPage]);

  useEffect(() => {
    const add = searchParams.get("add");
    if (!add) return;

    if (add === "item") {
      setTab("menu");
      setAddProductOpen(true);
      window.setTimeout(() => {
        addProductRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    } else if (add === "category") {
      setTab("categories");
      window.setTimeout(() => {
        addCategoryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }

    router.replace(pathname, { scroll: false });
  }, [searchParams, pathname, router]);

  useEffect(() => {
    setMenuPage(1);
  }, [query, categoryFilter]);

  useEffect(() => {
    if (menuPage > menuPageCount) setMenuPage(menuPageCount);
  }, [menuPage, menuPageCount]);

  const favoriteProducts = draftFeatured
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product): product is Product => Boolean(product));

  async function saveProduct(product: Product, form: FormData) {
    setMessage("");
    try {
      await patchCatalogProduct({
        productId: product.id,
        name: String(form.get("name") ?? product.name),
        shortDescription: String(form.get("shortDescription") ?? ""),
        description: String(form.get("description") ?? ""),
        basePriceCents: Math.round(Number(form.get("price")) * 100),
        isAvailable: form.get("available") === "on",
        categorySlug: String(form.get("categorySlug") ?? product.categorySlug),
        isVegetarian: form.get("vegetarian") === "on",
      });
      const file = form.get("imageFile");
      if (file instanceof File && file.size > 0) {
        const fd = new FormData();
        fd.set("file", file);
        await uploadProductImage(product.id, fd);
      }
      setMessage(t("admin.menuDashboard.saved"));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : t("admin.menuDashboard.saveFailed"));
    }
  }

  async function saveFavorites() {
    setSavingFeatured(true);
    setMessage("");
    try {
      await setFeaturedSlugs(draftFeatured);
      setMessage(t("admin.menuDashboard.favoritesSaved"));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : t("admin.menuDashboard.favoritesFailed"));
    } finally {
      setSavingFeatured(false);
    }
  }

  function toggleFavorite(slug: string) {
    setDraftFeatured((current) => {
      if (current.includes(slug)) return current.filter((item) => item !== slug);
      if (current.length >= FEATURED_HOME_LIMIT) return current;
      return [...current, slug];
    });
  }

  function openCategoryInMenu(category: Category) {
    setCategoryFilter(category.slug);
    setQuery("");
    setExpandedId(null);
    setTab("menu");
    setMessage(
      t("admin.menuDashboard.managingCategory", {
        name: category.name,
        count: products.filter((p) => p.categorySlug === category.slug).length,
      }),
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["menu", t("admin.menuDashboard.tabs.menu")],
            ["categories", t("admin.menuDashboard.tabs.categories")],
            ["favorites", t("admin.menuDashboard.tabs.favorites")],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={cn(
              "min-h-10 rounded-full px-4 text-xs font-semibold transition",
              tab === id ? "bg-[#3E2723] text-[#FAF6EF]" : "bg-white text-[#625B55] ring-1 ring-[#E2DCD3] hover:bg-[#FAF9F6]",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "menu" && (
        <>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="menu-search-shell flex max-w-md flex-1 items-center gap-2 rounded-full border border-[#E2DCD3] bg-white px-4 focus-within:border-[#C9B9A8]">
              <Search size={15} className="shrink-0 text-[#7B7269]" />
              <input
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setMenuPage(1);
                }}
                placeholder={t("admin.menuDashboard.searchPlaceholder")}
                className="admin-search-input min-h-9 flex-1 bg-transparent text-xs"
              />
            </div>
            <select
              value={categoryFilter}
              onChange={(event) => {
                setCategoryFilter(event.target.value);
                setMenuPage(1);
              }}
              className="min-h-9 rounded-full border border-[#E2DCD3] bg-white px-4 text-xs text-[#625B55]"
            >
              <option value="all">All categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {query.trim().length > 0 && categoryFilter !== "all" && (
            <p className="text-xs text-[#7B7269]">
              Searching all categories while a category filter is set ({categories.find((c) => c.slug === categoryFilter)?.name}).
            </p>
          )}

          <div className="overflow-hidden rounded-xl border border-[#E2DCD3] bg-white">
            <MenuTableHeader vegetarianLabel={t("admin.menuDashboard.vegetarianColumn")} />
            <ul className="divide-y divide-[#EDE8E0]">
              {paginatedMenu.map((product) => (
                <MenuProductRow
                  key={product.id}
                  product={product}
                  categories={categories}
                  featured={draftFeatured.includes(product.slug)}
                  expanded={expandedId === product.id}
                  onToggle={() => setExpandedId((current) => (current === product.id ? null : product.id))}
                  onSave={saveProduct}
                />
              ))}
            </ul>
            {!filtered.length && (
              <p className="p-8 text-center text-sm text-[#7B7269]">No items match your search.</p>
            )}
            {filtered.length > 0 && (
              <MenuTablePagination
                page={menuPage}
                pageCount={menuPageCount}
                total={filtered.length}
                pageSize={MENU_PAGE_SIZE}
                onPageChange={setMenuPage}
              />
            )}
          </div>

          <AddProductPanel
            categories={categories}
            onMessage={setMessage}
            open={addProductOpen}
            onOpenChange={setAddProductOpen}
            panelRef={addProductRef}
          />
        </>
      )}

      {tab === "categories" && (
        <div className="grid gap-6 lg:grid-cols-[1fr_.9fr]">
          <CategoryList categories={categories} products={products} onSelectCategory={openCategoryInMenu} />
          <div ref={addCategoryRef}>
            <AddCategoryPanel onMessage={setMessage} />
          </div>
        </div>
      )}

      {tab === "favorites" && (
        <div className="grid gap-6 lg:grid-cols-[1fr_.9fr]">
          <section className="border border-[#E2DCD3] bg-white p-6">
            <h2 className="font-serif text-2xl text-[#3E2723]">Homepage carousel</h2>
            <p className="mt-2 text-sm text-[#7B7269]">
              Choose up to {FEATURED_HOME_LIMIT} items for Our Favorites (4 per carousel slide; order matches selection).
            </p>
            <ol className="mt-6 space-y-3">
              {draftFeatured.map((slug, index) => {
                const product = products.find((item) => item.slug === slug);
                if (!product) return null;
                return (
                  <li
                    key={slug}
                    className="flex items-center gap-3 rounded-2xl border border-[#E2DCD3] bg-[#FAF9F6] p-3"
                  >
                    <GripVertical size={16} className="text-[#A89E94]" />
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFBF00] text-xs font-bold text-[#3E2723]">
                      {index + 1}
                    </span>
                    <div className="relative h-12 w-12 overflow-hidden rounded-xl">
                      <Image src={product.imageUrl} alt="" fill sizes="48px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm">{product.name}</p>
                      <p className="truncate text-xs text-[#7B7269]">{product.shortDescription}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleFavorite(slug)}
                      className="text-xs text-[#8E4535] underline"
                    >
                      Remove
                    </button>
                  </li>
                );
              })}
            </ol>
            <Button
              type="button"
              variant="accent"
              className="mt-6"
              disabled={savingFeatured}
              onClick={() => void saveFavorites()}
            >
              {savingFeatured ? t("common.saving") : t("admin.menuDashboard.publishFavorites")}
            </Button>
          </section>

          <section className="border border-[#E2DCD3] bg-white p-6">
            <h2 className="font-serif text-xl">Pick menu items</h2>
            <p className="mt-2 text-xs text-[#7B7269]">
              {draftFeatured.length}/{FEATURED_HOME_LIMIT} selected
            </p>
            <ul className="mt-4 max-h-[420px] space-y-2 overflow-y-auto">
              {products.map((product) => {
                const selected = draftFeatured.includes(product.slug);
                const disabled = !selected && draftFeatured.length >= FEATURED_HOME_LIMIT;
                return (
                  <li key={product.id}>
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => toggleFavorite(product.slug)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-left text-sm transition",
                        selected ? "border-[#FFBF00] bg-[#FFFBEB]" : "border-[#E2DCD3] hover:bg-[#FAF9F6]",
                        disabled && "opacity-40",
                      )}
                    >
                      <Star size={14} className={selected ? "fill-[#FFBF00] text-[#FFBF00]" : "text-[#C9B89F]"} />
                      <span className="flex-1">{product.name}</span>
                      <span className="text-xs text-[#7B7269]">{formatMoney(product.basePriceCents)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-[#7B7269]">Preview</h3>
            <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
              {favoriteProducts.map((product) => (
                <div key={product.id} className="overflow-hidden rounded-2xl border bg-white shadow-sm">
                  <div className="relative aspect-square">
                    <Image src={product.imageUrl} alt="" fill sizes="(max-width:768px) 45vw, 20vw" className="object-cover" />
                  </div>
                  <div className="p-3">
                    <p className="font-serif text-sm font-semibold">{product.name}</p>
                    <p className="mt-1 line-clamp-2 text-[11px] text-[#7B7269]">{product.shortDescription}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {message && (
        <p role="status" className="text-sm text-[#5C7352]">
          {message}
        </p>
      )}
    </div>
  );
}

const menuRowGrid =
  "grid min-w-[780px] grid-cols-[48px_minmax(10rem,1.35fr)_minmax(9rem,1fr)_5.5rem_2.75rem_2.75rem_minmax(8.5rem,auto)] items-center gap-x-3 gap-y-2";

const fieldClass =
  "h-9 w-full min-w-0 rounded-md border border-[#E2DCD3] bg-[#FAFAF8] px-2.5 text-xs text-[#292722] outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#FFBF00]/30";

function MenuTablePagination({
  page,
  pageCount,
  total,
  pageSize,
  onPageChange,
}: {
  page: number;
  pageCount: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}) {
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  return (
    <div className="flex flex-col gap-3 border-t border-[#E2DCD3] bg-[#FAF9F6] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-[#7B7269]">
        Showing {start}–{end} of {total} · {pageSize} per page
      </p>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="small"
          className="h-8 min-h-8 px-3 text-[11px]"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </Button>
        <span className="min-w-[4.5rem] text-center text-xs font-medium text-[#625B55]">
          {page} / {pageCount}
        </span>
        <Button
          type="button"
          variant="outline"
          size="small"
          className="h-8 min-h-8 px-3 text-[11px]"
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}

function MenuTableHeader({ vegetarianLabel }: { vegetarianLabel: string }) {
  return (
    <div className="overflow-x-auto border-b border-[#E2DCD3] bg-[#FAF9F6] px-4 py-2.5">
      <div className={cn(menuRowGrid, "text-[10px] font-semibold uppercase tracking-wide text-[#7B7269]")}>
        <span />
        <span>Item</span>
        <span>Category</span>
        <span>Price</span>
        <span className="text-center">Live</span>
        <span className="text-center">{vegetarianLabel}</span>
        <span className="text-right">Actions</span>
      </div>
    </div>
  );
}

function MenuProductRow({
  product,
  categories,
  featured,
  expanded,
  onToggle,
  onSave,
}: {
  product: Product;
  categories: Category[];
  featured: boolean;
  expanded: boolean;
  onToggle: () => void;
  onSave: (product: Product, form: FormData) => Promise<void>;
}) {
  return (
    <li className={cn(expanded && "bg-[#FFFCF6]")}>
      <form
        action={async (formData) => {
          await onSave(product, formData);
        }}
      >
        <div className="overflow-x-auto px-4 py-2.5">
          <div className={menuRowGrid}>
            <ProductThumb url={product.imageUrl} name={product.name} />
            <input name="name" defaultValue={product.name} className={fieldClass} aria-label="Item name" />
            <select name="categorySlug" defaultValue={product.categorySlug} className={fieldClass} aria-label="Category">
              {categories.map((category) => (
                <option key={category.id} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
            <AdminMoneyField name="price" defaultValue={product.basePriceCents / 100} ariaLabel="Price" />
            <label className="flex h-9 items-center justify-center">
              <input
                name="available"
                type="checkbox"
                defaultChecked={product.isAvailable}
                className="h-4 w-4 accent-[#3E2723]"
                aria-label="Available on menu"
              />
            </label>
            <label className="flex h-9 items-center justify-center">
              <input
                name="vegetarian"
                type="checkbox"
                defaultChecked={isVegetarianProduct(product)}
                className="h-4 w-4 accent-[#5C7352]"
                aria-label="Vegetarian item"
              />
            </label>
            <div className="flex items-center justify-end gap-1.5">
              {featured && (
                <span
                  title="On homepage"
                  className="mr-0.5 rounded bg-[#FFBF00]/30 px-1.5 py-0.5 text-[9px] font-bold text-[#6B4E3D]"
                >
                  ★
                </span>
              )}
              <label
                title="Upload photo"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#E2DCD3] text-[#625B55] hover:bg-[#FAF9F6]"
              >
                <ImagePlus size={14} />
                <input name="imageFile" type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" />
              </label>
              <Button type="submit" size="small" variant="accent" className="h-9 min-h-9 shrink-0 px-3 text-[11px]">
                Save
              </Button>
              <button
                type="button"
                onClick={onToggle}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E2DCD3] text-[#625B55] hover:bg-[#FAF9F6]"
                aria-expanded={expanded}
                aria-label={expanded ? "Hide details" : "Edit descriptions"}
              >
                <ChevronDown size={14} className={cn("transition", expanded && "rotate-180")} />
              </button>
            </div>
          </div>
        </div>

        {expanded && (
          <div className="grid gap-2 border-t border-[#EDE8E0] bg-[#FAF9F6]/80 px-3 py-3 sm:grid-cols-2">
            <label className="block text-[10px] font-semibold uppercase tracking-wide text-[#7B7269]">
              Short line
              <input
                name="shortDescription"
                defaultValue={product.shortDescription}
                className={cn(fieldClass, "mt-1")}
              />
            </label>
            <label className="block text-[10px] font-semibold uppercase tracking-wide text-[#7B7269] sm:col-span-2">
              Full description
              <textarea
                name="description"
                rows={2}
                defaultValue={product.description}
                className={cn(fieldClass, "mt-1 resize-y py-2")}
              />
            </label>
          </div>
        )}
      </form>
    </li>
  );
}

function ProductThumb({ url, name }: { url: string; name: string }) {
  return (
    <div className="relative h-9 w-9 shrink-0 justify-self-center overflow-hidden rounded-md bg-[#F4F2EE]">
      <Image src={url} alt="" fill sizes="44px" className="object-cover" />
      <span className="sr-only">{name}</span>
    </div>
  );
}

function CategoryList({
  categories,
  products,
  onSelectCategory,
}: {
  categories: Category[];
  products: Product[];
  onSelectCategory: (category: Category) => void;
}) {
  return (
    <div className="border border-[#E2DCD3] bg-white p-6">
      <h2 className="font-serif text-2xl">Categories</h2>
      <p className="mt-2 text-xs text-[#7B7269]">Click a category to manage its menu items.</p>
      <ul className="mt-5 divide-y divide-[#EDE8E0]">
        {categories.map((category) => {
          const count = countProductsForCategory(products, category.slug);
          return (
            <li key={category.id}>
              <button
                type="button"
                onClick={() => onSelectCategory(category)}
                className="flex w-full items-center gap-4 rounded-lg py-3 text-left transition hover:bg-[#FAF9F6] focus-visible:bg-[#FAF9F6]"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#F4F2EE]">
                  <Image src={category.image} alt="" fill sizes="56px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-[#3E2723]">{category.name}</p>
                  <p className="truncate text-xs text-[#7B7269]">{category.description}</p>
                </div>
                <span className="shrink-0 text-xs font-medium text-[#7B7269]">
                  {count} {count === 1 ? "item" : "items"} →
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function AddProductPanel({
  categories,
  onMessage,
  open,
  onOpenChange,
  panelRef,
}: {
  categories: Category[];
  onMessage: (message: string) => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  panelRef?: RefObject<HTMLDetailsElement | null>;
}) {
  const { t } = useI18n();

  return (
    <details
      ref={panelRef}
      open={open}
      onToggle={(event) => onOpenChange?.(event.currentTarget.open)}
      className="group rounded-xl border border-[#E2DCD3] bg-white px-4 py-3"
    >
      <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-[#3E2723] marker:content-none">
        <Plus size={16} /> Add new menu item
      </summary>
      <form
        action={async (formData) => {
          try {
            await addCatalogProduct(formData);
            onMessage("New menu item added.");
          } catch (error) {
            onMessage(error instanceof Error ? error.message : "Could not add item.");
          }
        }}
        className="mt-4 grid gap-3 sm:grid-cols-2"
      >
        <label className="text-[10px] font-semibold uppercase tracking-wide text-[#7B7269] sm:col-span-2">
          Name
          <input name="name" required className={cn(fieldClass, "mt-1")} />
        </label>
        <label className="text-[10px] font-semibold uppercase tracking-wide text-[#7B7269]">
          Category
          <select name="categorySlug" required className={cn(fieldClass, "mt-1 bg-white")}>
            {categories.map((category) => (
              <option key={category.id} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-[10px] font-semibold uppercase tracking-wide text-[#7B7269]">
          Price
          <AdminMoneyField name="price" required className="mt-1" />
        </label>
        <label className="text-[10px] font-semibold uppercase tracking-wide text-[#7B7269] sm:col-span-2">
          Description
          <textarea name="description" rows={2} required className={cn(fieldClass, "mt-1 resize-y py-2")} />
        </label>
        <AdminImageUploadField name="imageFile" required />
        <label className="flex min-h-10 cursor-pointer items-center gap-2.5 rounded-full border border-[#E2DCD3] bg-[#FAF9F6] px-3.5 text-xs font-medium text-[#3E2723] sm:col-span-2 sm:w-fit">
          <input name="vegetarian" type="checkbox" className="h-4 w-4 accent-[#5C7352]" />
          <span>{t("admin.menuDashboard.vegetarianOption")}</span>
        </label>
        <Button type="submit" variant="accent" size="small" className="sm:col-span-2 sm:w-fit">
          Add menu item
        </Button>
      </form>
    </details>
  );
}

function AdminImageUploadField({
  name,
  required = false,
  labelKey = "photoLabel",
  className,
}: {
  name: string;
  required?: boolean;
  labelKey?: "photoLabel" | "categoryPhotoLabel";
  className?: string;
}) {
  const { t } = useI18n();
  const [fileName, setFileName] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function handleFile(file: File | null) {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (!file) {
      setFileName("");
      setPreviewUrl(null);
      return;
    }
    setFileName(file.name);
    setPreviewUrl(URL.createObjectURL(file));
  }

  return (
    <div className={cn("sm:col-span-2", className)}>
      <p className="text-[10px] font-semibold uppercase tracking-wide text-[#7B7269]">
        {t(`admin.menuDashboard.${labelKey}`)}
      </p>
      <label
        className={cn(
          "mt-2 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-8 transition",
          previewUrl
            ? "border-[#C9A227]/60 bg-[#FFFBF3]"
            : "border-[#E2DCD3] bg-[#FAF9F6] hover:border-[#C9A227]/50 hover:bg-[#FFFBF3]/60",
        )}
      >
        <input
          name={name}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          required={required}
          className="sr-only"
          onChange={(event) => handleFile(event.target.files?.[0] ?? null)}
        />
        {previewUrl ? (
          <div className="flex w-full max-w-sm flex-col items-center gap-3">
            <div className="relative h-36 w-full overflow-hidden rounded-lg border border-[#E9E0D4] bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={previewUrl} alt="" className="h-full w-full object-cover" />
            </div>
            <p className="text-center text-xs font-medium text-[#3E2723]">{fileName}</p>
            <span className="text-[11px] text-[#8E4535]">{t("admin.menuDashboard.photoCta")}</span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#3E2723]/10 text-[#3E2723]">
              <ImagePlus size={28} strokeWidth={1.75} />
            </span>
            <p className="text-sm font-semibold text-[#3E2723]">{t("admin.menuDashboard.photoCta")}</p>
            <p className="max-w-xs text-[11px] leading-relaxed text-[#7B7269]">{t("admin.menuDashboard.photoDrop")}</p>
            <p className="text-[10px] text-[#9A8F84]">{t("admin.menuDashboard.photoHint")}</p>
          </div>
        )}
      </label>
    </div>
  );
}

function AddCategoryPanel({ onMessage }: { onMessage: (message: string) => void }) {
  return (
    <div className="border border-[#E2DCD3] bg-white p-6">
      <h2 className="font-serif text-xl">Add category</h2>
      <form
        action={async (formData) => {
          try {
            await addCatalogCategory(formData);
            onMessage("Category added.");
          } catch (error) {
            onMessage(error instanceof Error ? error.message : "Could not add category.");
          }
        }}
        className="mt-4 grid gap-4"
      >
        <label className="text-xs font-semibold uppercase tracking-wide text-[#7B7269]">
          Name
          <input name="name" required className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm" />
        </label>
        <label className="text-xs font-semibold uppercase tracking-wide text-[#7B7269]">
          Description
          <textarea name="description" rows={2} required className="mt-1 w-full rounded-lg border p-3 text-sm" />
        </label>
        <label className="text-xs font-semibold uppercase tracking-wide text-[#7B7269]">
          Image path (optional)
          <input
            name="image"
            placeholder="/demo/categories/coffee.jpg"
            className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm"
          />
        </label>
        <AdminImageUploadField name="imageFile" labelKey="categoryPhotoLabel" className="col-span-full" />
        <Button type="submit" variant="accent" className="w-fit">
          Add category
        </Button>
      </form>
    </div>
  );
}