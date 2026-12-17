"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/components/i18n/locale-provider";
import type { BusinessConfig } from "@/types/business";

export function SiteFooter({ business }: { business: BusinessConfig }) {
  const { t } = useI18n();
  const logoSrc = business.logos.primary ?? "/branding/cafe-de-colombia-logo.png";

  return (
    <footer className="hidden border-t border-[#FFBF00]/25 bg-[#3E2723] text-[#FAF6EF] lg:block">
      <div className="container-site grid gap-8 py-10 lg:grid-cols-[minmax(0,1.35fr)_0.72fr_minmax(0,0.95fr)] lg:items-start lg:gap-x-10 lg:gap-y-6 lg:py-12">
        <div className="flex gap-5 sm:gap-6">
          <Link href="/" className="inline-flex shrink-0" aria-label={t("footer.homeAria", { name: business.name })}>
            <span className="logo-badge relative h-[172px] w-[172px] shrink-0 overflow-hidden rounded-full ring-[3px] ring-[#FFBF00] transition hover:ring-[#FFBF00]/90">
              <Image src={logoSrc} alt="" fill sizes="172px" className="object-contain p-2" quality={95} />
            </span>
          </Link>
          <div className="min-w-0 pt-1">
            <p className="font-serif text-xl font-semibold leading-snug">{business.name}</p>
            <p className="mt-1.5 max-w-sm text-sm leading-5 text-[#FAF6EF]/75">{business.description}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
            {business.social.instagram && (
              <FooterSocialLink href={business.social.instagram} label={t("footer.instagram")}>
                <InstagramIcon />
              </FooterSocialLink>
            )}
            {business.social.facebook && (
              <FooterSocialLink href={business.social.facebook} label={t("footer.facebook", { name: business.name })}>
                <FacebookIcon />
              </FooterSocialLink>
            )}
            </div>
          </div>
        </div>

        <div className="lg:pt-1">
          <p className="mb-3 text-[11px] font-semibold tracking-[0.14em] text-[#FFBF00] uppercase">{t("footer.explore")}</p>
          <nav className="flex flex-col items-start gap-2 text-sm leading-snug text-[#FAF6EF]/88">
            <Link href="/menu" className="transition hover:text-[#FFBF00]">
              {t("nav.menu")}
            </Link>
            <Link href="/order" className="transition hover:text-[#FFBF00]">
              {t("footer.orderOnline")}
            </Link>
            <Link href="/about" className="transition hover:text-[#FFBF00]">
              {t("footer.ourStory")}
            </Link>
            <Link href="/gallery" className="transition hover:text-[#FFBF00]">
              {t("footer.gallery")}
            </Link>
            <Link href="/booking" className="transition hover:text-[#FFBF00]">
              {t("nav.book")}
            </Link>
            <Link href="/contact" className="transition hover:text-[#FFBF00]">
              {t("nav.contact")}
            </Link>
            <Link href="/login/admin" className="transition hover:text-[#FFBF00]">
              {t("nav.admin")}
            </Link>
          </nav>
        </div>

        <div className="lg:pt-1">
          <p className="mb-3 text-[11px] font-semibold tracking-[0.14em] text-[#FFBF00] uppercase">{t("footer.visit")}</p>
          <p className="text-sm leading-snug text-[#FAF6EF]/88">
            <a
              href={business.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-1 transition hover:text-[#FFBF00]"
            >
              {business.contact.address}
              <ArrowUpRight size={14} className="mt-0.5 shrink-0 opacity-70" aria-hidden />
            </a>
          </p>
          <p className="mt-1.5 text-sm leading-snug text-[#FAF6EF]/70">
            <a href={`tel:${business.contact.phone.replace(/\D/g, "")}`} className="transition hover:text-[#FFBF00]">
              {business.contact.phone}
            </a>
          </p>
          {business.contact.email && (
            <p className="mt-1 text-sm leading-snug text-[#FAF6EF]/70">
              <a href={`mailto:${business.contact.email}`} className="transition hover:text-[#FFBF00]">
                {business.contact.email}
              </a>
            </p>
          )}
          <FooterHours hours={business.hours} title={t("footer.hours")} />
        </div>
      </div>

      <div className="border-t border-[#FAF6EF]/10">
        <div className="container-site flex flex-col gap-3 py-4 text-[11px] text-[#FAF6EF]/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {business.footer.copyright}
          </p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="hover:text-[#FFBF00]">
              {t("footer.privacy")}
            </Link>
            <Link href="/terms" className="hover:text-[#FFBF00]">
              {t("footer.terms")}
            </Link>
            <Link href="/refund-policy" className="hover:text-[#FFBF00]">
              {t("footer.refunds")}
            </Link>
            <Link href="/accessibility" className="hover:text-[#FFBF00]">
              {t("footer.accessibility")}
            </Link>
            {business.footer.showOverdrive && (
              <a href="https://overdriveio.com" className="inline-flex items-center gap-1 hover:text-[#FFBF00]">
                {t("footer.poweredBy")} <ArrowUpRight size={11} />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterSocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF6EF]/20 bg-[#FAF6EF]/5 text-[#FAF6EF]/90 transition duration-200 hover:scale-110 hover:border-[#FFBF00] hover:bg-[#FFBF00]/20 hover:text-[#FFBF00] hover:shadow-[0_0_16px_rgba(255,191,0,0.22)]"
    >
      <span className="transition duration-200 group-hover:scale-110">{children}</span>
    </a>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function FooterHours({ hours, title }: { hours: BusinessConfig["hours"]; title: string }) {
  return (
    <div className="mt-4 border-t border-[#FAF6EF]/12 pt-4">
      <p className="text-[11px] font-semibold tracking-[0.12em] text-[#FAF6EF]/50 uppercase">{title}</p>
      <dl className="mt-2.5 space-y-2">
        {hours.map((row) => (
          <div key={row.day} className="grid grid-cols-[1fr_auto] items-baseline gap-x-5 text-sm leading-snug">
            <dt className="text-[#FAF6EF]/75">{row.day}</dt>
            <dd className="m-0 shrink-0 text-right font-medium tabular-nums text-[#FAF6EF]/90">
              {row.opens} – {row.closes}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}