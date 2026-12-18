import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { demoBusiness } from "@/config/business";
import { getServerI18n } from "@/i18n/server";
import { localizeBusiness } from "@/i18n/localize-business";
import { localizeCategories, localizeProducts } from "@/i18n/localize-catalog";
import { catalogService } from "@/services/catalog/catalog-service";
import { HomeFavoritesCarousel } from "@/components/storefront/home-favorites-carousel";
import { Button } from "@/components/ui/button";
import { HomeCategoryFilters } from "@/components/storefront/home-category-filters";
import { HomeHeroDesktop } from "@/components/storefront/home-hero-desktop";
import { HomeMobileIntro } from "@/components/storefront/home-mobile-intro";
import { LocationMap } from "@/components/storefront/location-map";
import { cn } from "@/lib/utils";

export default async function Home() {
  const { locale, t } = await getServerI18n();
  const [featuredRaw, categoriesRaw] = await Promise.all([
    catalogService.getFeatured(),
    catalogService.listCategories(),
  ]);
  const b = localizeBusiness(demoBusiness, locale);
  const featured = localizeProducts(featuredRaw, locale);
  const categories = localizeCategories(categoriesRaw, locale);

  return (
    <>
      <HomeMobileIntro
        title={t("home.mobileTitle")}
        logoSrc={b.logos.primary ?? "/branding/warique-logo.png"}
        businessName={b.name}
      />

      <HomeHeroDesktop business={b} />

      <section className="container-site pb-2 pt-0 lg:pb-3">
        <HomeCategoryFilters categories={categories} />
      </section>

      <section className="home-section home-section--tight-top bg-surface pb-3 lg:pb-4">
        <div className="container-site max-w-[1180px]">
          <div className="mb-3 flex items-end justify-between gap-4 lg:mb-4">
            <div>
              <h2 className="font-serif text-[26px] font-semibold leading-tight text-foreground md:text-[30px]">{t("home.favorites")}</h2>
              <p className="mt-1 text-sm text-muted-foreground lg:hidden">{t("home.favoritesSubtitle")}</p>
            </div>
            <Button asChild variant="link" className="hidden text-sm md:flex">
              <Link href="/menu">
                {t("common.viewMenu")} <ArrowRight size={16} />
              </Link>
            </Button>
          </div>
          <HomeFavoritesCarousel products={featured} />
          <Button asChild variant="link" className="mt-4 md:hidden">
            <Link href="/menu">
              {t("common.viewMenu")} <ArrowRight size={15} />
            </Link>
          </Button>
        </div>
      </section>

      <HomeMomentsBento categories={categories} t={t} />

      <section className="home-section hidden lg:block">
        <div className="container-site grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="relative h-[300px] overflow-hidden rounded-2xl lg:h-[320px] xl:h-[360px]">
            <Image
              src="/demo/gallery/warique-storefront.jpg"
              alt="Warique Restauran storefront on 37th Avenue in Jackson Heights"
              fill
              quality={95}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <div className="max-w-lg">
            <p className="eyebrow">{t("home.storyEyebrow")}</p>
            <h2 className="display-title mt-2 text-[32px] xl:text-[36px]">{t("home.storyTitle")}</h2>
            <p className="mt-3 text-[15px] leading-6 text-muted-foreground">{b.description}</p>
            <Button asChild variant="link" className="mt-4">
              <Link href="/about">
                {t("home.storyCta")} <ArrowRight size={15} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="home-section home-section--tight-top hidden lg:block">
        <div className="container-site">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{t("home.visitEyebrow")}</p>
              <p className="mt-1.5 max-w-md text-sm leading-snug text-muted-foreground">{b.contact.address}</p>
            </div>
            <Button asChild variant="outline" size="small" className="shrink-0 border-[#E9E0D4] bg-white">
              <a href={b.contact.mapsUrl} target="_blank" rel="noopener noreferrer">
                {t("common.getDirections")} <ArrowUpRight size={14} />
              </a>
            </Button>
          </div>
          <LocationMap address={b.contact.address} />
        </div>
      </section>

    </>
  );
}

const momentCards = [
  { slug: "ceviches", placement: "col-start-1 row-start-1 lg:col-start-1 lg:row-start-1" },
  { slug: "appetizers", placement: "col-start-2 row-start-1 lg:col-start-2 lg:row-start-1" },
  { slug: "main-courses", placement: "col-start-2 row-start-2 lg:col-start-3 lg:row-start-1" },
  { slug: "desserts", placement: "col-start-1 row-start-2 lg:col-start-1 lg:row-start-2" },
  { slug: "pollo-a-la-brasa", placement: "col-start-1 row-start-3 lg:col-start-2 lg:row-start-2" },
  { slug: "seafood", placement: "col-start-2 row-start-3 lg:col-start-3 lg:row-start-2" },
] as const;

function HomeMomentsBento({
  categories,
  t,
}: {
  categories: typeof import("@/config/demo-data").categories;
  t: (path: string) => string;
}) {
  const bySlug = Object.fromEntries(categories.map((category) => [category.slug, category]));

  return (
    <section className="home-section bg-surface-alt">
      <div className="container-site">
        <p className="flex items-center gap-3 font-serif text-[14px] italic text-foreground md:text-[15px]">
          {t("home.momentsEyebrow")}
          <span className="h-[2px] max-w-[96px] flex-1 bg-accent md:max-w-[140px]" aria-hidden />
        </p>
        <h2 className="display-title mt-2 max-w-3xl text-[28px] leading-[1.1] text-foreground md:text-[34px]">
          {t("home.momentsTitle")}
        </h2>

        <div className="mt-5 grid grid-cols-2 gap-3 lg:mt-6 lg:grid-cols-3 lg:gap-3.5">
          {momentCards.map((card) => {
            const category = bySlug[card.slug];
            if (!category) return null;
            const image = `/demo/categories/${card.slug}.jpg`;
            const title = t(`home.moments.${card.slug}.title`);
            const description = t(`home.moments.${card.slug}.description`);
            return (
              <Link
                key={card.slug}
                href={`/menu/${category.slug}`}
                className={cn("group relative block aspect-square overflow-hidden rounded-2xl", card.placement)}
              >
                <div className="relative h-full w-full">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    unoptimized
                    quality={95}
                    sizes="(min-width: 1024px) 33vw, 45vw"
                    className="image-zoom object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3.5 md:p-4 lg:p-5">
                    <div className="max-w-[85%] min-w-0">
                      <h3 className="font-serif text-[19px] font-semibold leading-tight text-white md:text-[21px]">{title}</h3>
                      <p className="mt-1 font-sans text-[11px] leading-snug text-white/92 md:text-[12px]">{description}</p>
                    </div>
                    <ArrowUpRight className="mb-0.5 shrink-0 text-white" size={22} strokeWidth={2.25} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}