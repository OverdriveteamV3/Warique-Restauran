import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock3, MapPin, ShoppingBag } from "lucide-react";
import { catalogService } from "@/services/catalog/catalog-service";
import { getServerI18n } from "@/i18n/server";
import { localizeCategories, localizeProducts } from "@/i18n/localize-catalog";
import { PageIntro } from "@/components/storefront/page-intro";
import { MenuExplorer } from "@/components/menu/menu-explorer";
import { notFound } from "next/navigation"; import { demoBusiness } from "@/config/business";
export const metadata: Metadata = { title: "Order Online" };
export const dynamic = "force-dynamic";

export default async function OrderPage({ searchParams }: PageProps<"/order">) {
  if (!demoBusiness.features.cartEnabled) notFound();
  const { q } = await searchParams;
  const { locale } = await getServerI18n();
  const [products, categories] = await Promise.all([
    localizeProducts(await catalogService.listProducts(), locale),
    localizeCategories(await catalogService.listCategories(), locale),
  ]);
  return (
    <>
      <PageIntro eyebrow="Order ahead" title="Your favorites, ready when you are." />
      <div className="container-site grid gap-4 pb-10 md:grid-cols-3">
        {[
          [ShoppingBag, "Choose your order", "Browse the menu and customize your favorites."],
          [MapPin, "Pickup or local delivery", "Choose what works best at checkout."],
          [Clock3, "Select a time", "ASAP or schedule around your day."],
        ].map(([Icon, title, copy]) => {
          const I = Icon as typeof ShoppingBag;
          return (
            <div key={title as string} className="flex gap-4 border bg-surface p-5">
              <I className="text-primary" size={21} strokeWidth={1.5} />
              <div>
                <h2 className="font-serif text-xl">{title as string}</h2>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{copy as string}</p>
              </div>
            </div>
          );
        })}
      </div>
      <Suspense fallback={null}>
        <MenuExplorer products={products} categories={categories} initialQuery={typeof q === "string" ? q : ""} />
      </Suspense>
    </>
  );
}
