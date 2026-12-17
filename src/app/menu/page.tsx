import type { Metadata } from "next";
import { Suspense } from "react";
import { MenuExplorer } from "@/components/menu/menu-explorer";
import { catalogService } from "@/services/catalog/catalog-service";
import { requireFeature } from "@/lib/permissions/features";
import { demoBusiness } from "@/config/business";
import { getServerI18n } from "@/i18n/server";
import { localizeBusiness } from "@/i18n/localize-business";
import { localizeCategories, localizeProducts } from "@/i18n/localize-catalog";

export const metadata: Metadata = { title: "Our Menu", description: "Explore artisan pastries, naturally leavened bread, breakfast, lunch, and specialty coffee." };
export const dynamic = "force-dynamic";

export default async function MenuPage({ searchParams }: PageProps<"/menu">) {
  requireFeature(demoBusiness, "menuEnabled");
  const { q } = await searchParams;
  const { locale, t } = await getServerI18n();
  const [productsRaw, categoriesRaw] = await Promise.all([
    catalogService.listProducts(),
    catalogService.listCategories(),
  ]);
  const products = localizeProducts(productsRaw, locale);
  const categories = localizeCategories(categoriesRaw, locale);
  return (
    <>
      <div className="container-site py-12 md:py-16">
        <p className="eyebrow text-primary">{t("home.momentsEyebrow")}</p>
        <h1 className="display-title mt-4 text-[54px] md:text-[72px]">{t("pages.menu.title")}.</h1>
        <p className="mt-5 max-w-lg text-sm leading-6 text-muted-foreground">
          {localizeBusiness(demoBusiness, locale).description}
        </p>
      </div>
      <Suspense fallback={null}>
        <MenuExplorer products={products} categories={categories} initialQuery={typeof q === "string" ? q : ""} />
      </Suspense>
    </>
  );
}
