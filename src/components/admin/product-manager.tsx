"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Product } from "@/types/catalog";
import { updateProduct } from "@/app/admin/actions";
import { productMatchesSearchQuery } from "@/lib/catalog/product-search";

export function ProductManager({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");

  const visible = useMemo(
    () => products.filter((product) => productMatchesSearchQuery(product, query)),
    [products, query],
  );

  async function save(product: Product, form: FormData) {
    const result = await updateProduct(product.id, {
      basePriceCents: Math.round(Number(form.get("price")) * 100),
      isAvailable: form.get("available") === "on",
      isFeatured: form.get("featured") === "on",
    });
    setMessage(
      result.demo
        ? "Demo mode: changes are not persisted. Connect Supabase to enable editing."
        : "Product updated and storefront cache refreshed.",
    );
  }

  return (
    <>
      <div className="menu-search-shell mb-5 flex max-w-sm items-center gap-2 border border-[#E2DCD3] bg-white px-3 focus-within:border-[#C9B9A8]">
        <Search size={15} className="text-[#7B7269]" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search name, description, category, modifiers…"
          className="search-input-plain min-h-10 flex-1 bg-transparent text-xs"
        />
      </div>
      <div className="overflow-x-auto border border-[#E2DCD3] bg-white">
        <table className="w-full min-w-[760px] text-left text-xs">
          <thead className="bg-[#FAF9F6] text-[#7B7269]">
            <tr>
              {["Product", "Category", "Price", "Available", "Featured", ""].map((label) => (
                <th key={label} className="p-4 font-medium">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((product) => (
              <tr key={product.id} className="border-t">
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-10">
                      <Image src={product.imageUrl} alt="" fill sizes="40px" className="object-cover" />
                    </div>
                    <span className="font-medium">{product.name}</span>
                  </div>
                </td>
                <td className="capitalize">{product.categorySlug.replaceAll("-", " ")}</td>
                <td colSpan={4}>
                  <form
                    action={async (form) => save(product, form)}
                    className="grid grid-cols-[130px_100px_90px_80px] items-center gap-3"
                  >
                    <div className="flex items-center">
                      $
                      <input
                        name="price"
                        type="number"
                        step="0.01"
                        min="0"
                        defaultValue={(product.basePriceCents / 100).toFixed(2)}
                        className="ml-1 h-9 w-24 border px-2"
                      />
                    </div>
                    <label className="flex items-center gap-2">
                      <input name="available" type="checkbox" defaultChecked={product.isAvailable} />
                      In stock
                    </label>
                    <label className="flex items-center gap-2">
                      <input name="featured" type="checkbox" defaultChecked={product.isFeatured} />
                      Featured
                    </label>
                    <button type="submit" className="min-h-9 bg-[#29231F] px-3 text-white">
                      Save
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p role="status" className="mt-4 text-xs text-[#756A60]">
        {message}
      </p>
    </>
  );
}