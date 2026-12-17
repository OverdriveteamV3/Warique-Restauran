import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, ShoppingBag } from "lucide-react";
import type { BusinessConfig } from "@/types/business";
import { HeroLogo } from "@/components/storefront/hero-logo";

export function HomeHeroDesktop({ business }: { business: BusinessConfig }) {
  const h = business.hero;
  const logoSrc = business.logos.primary ?? "/branding/cafe-de-colombia-logo.png";

  return (
    <section className="home-top-hero relative hidden overflow-visible bg-background lg:-mt-[76px] lg:block lg:pt-[76px]">
      <HeroCurveDefs />

      <div className="container-site relative z-10 grid min-h-[360px] grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] items-center gap-3 pb-4 pt-0 xl:min-h-[400px] xl:pb-6">
        <div className="max-w-[500px] py-1 pr-2">
          <HeroLogo
            src={logoSrc}
            name={business.name}
            size="desktop"
            className="relative z-50 -mt-[52px] mb-1 xl:-mt-[58px]"
          />
          <p className="font-serif text-[20px] font-medium italic leading-snug tracking-[-0.01em] text-[#6B4E3D] xl:text-[24px]">
            {h.eyebrow} —
          </p>
          <h1 className="display-title mt-2 text-balance text-[36px] leading-[1.06] text-foreground xl:text-[42px]">
            {h.title}
          </h1>
          <p className="mt-3 max-w-[420px] text-[15px] leading-6 text-muted-foreground">{h.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Link
              href={h.primaryHref}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent px-6 text-[14px] font-semibold text-foreground shadow-[0_8px_24px_rgba(223,163,43,0.35)] transition hover:brightness-105"
            >
              <ShoppingBag size={18} strokeWidth={2} />
              {h.primaryLabel}
              <ArrowRight size={17} strokeWidth={2.25} />
            </Link>
            <Link
              href={h.secondaryHref}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-foreground/15 bg-surface px-6 text-[14px] font-semibold text-foreground shadow-sm transition hover:bg-surface/90"
            >
              <CalendarDays size={18} strokeWidth={1.75} />
              {h.secondaryLabel}
            </Link>
          </div>
        </div>
        <div aria-hidden className="relative min-h-[300px] xl:min-h-[340px]" />
      </div>

      <div className="pointer-events-none absolute bottom-3 right-0 top-0 w-[min(54vw,700px)] max-w-[700px] xl:bottom-4">
        <div className="hero-image-shell relative h-full w-full">
          <Image
            src={h.image}
            alt="Colombian coffee and pastries at Café de Colombia Bakery"
            fill
            priority
            unoptimized
            sizes="(min-width: 1280px) 1464px, 100vw"
            className="object-cover object-[56%_48%]"
          />
        </div>
      </div>
    </section>
  );
}

function HeroCurveDefs() {
  // Smooth concave left edge + generous rounded top-right / bottom-right (mockup-style)
  const shape =
    "M 0.172,0.012 C 0.028,0.205 0.028,0.795 0.172,0.988 L 0.862,0.988 C 0.952,0.988 0.988,0.948 0.988,0.888 L 0.988,0.112 C 0.988,0.052 0.952,0.012 0.862,0.012 Z";

  return (
    <svg aria-hidden className="pointer-events-none absolute h-0 w-0" focusable="false">
      <defs>
        <clipPath id="home-hero-curve" clipPathUnits="objectBoundingBox">
          <path d={shape} />
        </clipPath>
      </defs>
    </svg>
  );
}