"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import { HeroLogo } from "@/components/storefront/hero-logo";

const mobileLogoBg = "/demo/gallery/cafe-storefront-mobile-bg.jpg";

export function HomeMobileIntro({
  title,
  logoSrc,
  businessName,
}: {
  title: string;
  logoSrc: string;
  businessName: string;
}) {
  return (
    <section className="lg:hidden">
      <div className="relative isolate overflow-hidden border-b border-border/50 bg-background px-4 pb-7 pt-4 sm:pb-8 sm:pt-5">
        <Image
          src={mobileLogoBg}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_42%] opacity-[0.58]"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/65 via-background/50 to-background/72" aria-hidden />
        <div className="relative z-10 flex w-full justify-center">
          <HeroLogo src={logoSrc} name={businessName} size="mobileHero" className="mx-auto" />
        </div>
      </div>

      <div className="px-5 pb-2 pt-4">
        <p className="text-center text-sm font-medium text-muted-foreground">Buen Día 👋</p>
        <h1 className="display-title mt-1 text-center text-[32px] leading-[1.08] text-foreground">{title}</h1>
        <Link
          href="/menu"
          className="mt-5 flex min-h-12 items-center gap-3 rounded-full bg-secondary/80 px-4 text-sm text-muted-foreground"
        >
          <Search size={18} className="shrink-0 text-foreground/70" />
          <span className="flex-1">Search menu...</span>
          <SlidersHorizontal size={18} className="shrink-0 text-foreground/70" />
        </Link>
      </div>
    </section>
  );
}