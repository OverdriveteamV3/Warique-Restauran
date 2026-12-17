import { notFound } from "next/navigation";
import { MenuExplorer } from "@/components/menu/menu-explorer";
import { catalogService } from "@/services/catalog/catalog-service";
import { requireFeature } from "@/lib/permissions/features";
import { demoBusiness } from "@/config/business";
import { getServerI18n } from "@/i18n/server";
import { localizeCategories, localizeProducts } from "@/i18n/localize-catalog";

export const dynamic = "force-dynamic";

export default async function CategoryPage({ params }: PageProps<"/menu/[category]">) {
  requireFeature(demoBusiness, "menuEnabled");
  const { category: slug } = await params;
  const { locale, t } = await getServerI18n();
  const [productsRaw, categoriesRaw] = await Promise.all([
    catalogService.listProducts(),
    catalogService.listCategories(),
  ]);
  const products = localizeProducts(productsRaw, locale);
  const categories = localizeCategories(categoriesRaw, locale);
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();
  return (
    <>
      <div className="container-site py-12 md:py-16">
        <p className="eyebrow text-primary">{t("pages.menu.title")}</p>
        <h1 className="display-title mt-4 text-[54px] md:text-[72px]">{category.name}.</h1>
        <p className="mt-5 text-sm text-muted-foreground">{category.description}</p>
      </div>
      <MenuExplorer products={products} categories={categories} initialCategory={slug} />
    </>
  );
}
