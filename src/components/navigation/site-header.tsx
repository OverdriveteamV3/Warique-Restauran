"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/i18n/language-toggle";
import { useI18n } from "@/components/i18n/locale-provider";
import { useCart } from "@/stores/cart-store";
import type { BusinessConfig } from "@/types/business";
import { cn } from "@/lib/utils";

export function SiteHeader({ business }: { business: BusinessConfig }) {
  const pathname = usePathname();
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const lines = useCart((state) => state.lines);
  const setCartOpen = useCart((state) => state.setOpen);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/menu", label: t("nav.menu"), enabled: business.features.menuEnabled },
    { href: "/order", label: t("nav.order"), enabled: business.features.checkoutEnabled },
    { href: "/about", label: t("nav.about") },
    { href: "/contact", label: t("nav.contact") },
  ].filter((link) => link.enabled !== false);

  const isAdmin = pathname.startsWith("/admin");
  const homeBlend = pathname === "/" && !isAdmin;
  const [homeScrolled, setHomeScrolled] = useState(false);

  useEffect(() => {
    if (!homeBlend) {
      setHomeScrolled(false);
      return;
    }

    const onScroll = () => setHomeScrolled(window.scrollY > 28);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [homeBlend]);

  if (isAdmin) return null;

  const homeHeaderSolid = homeBlend && (homeScrolled || menuOpen);

  return (
    <>
      {business.announcement.enabled && (
        <div className="bg-foreground px-5 py-2 text-center text-[10px] font-medium tracking-[.09em] text-surface">
          {business.announcement.text}
        </div>
      )}
      <header
        className={cn(
          "sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-300",
          homeBlend
            ? cn(
                "overflow-visible",
                homeHeaderSolid
                  ? "border-b border-border/70 bg-background/96 shadow-[0_10px_28px_rgba(74,55,40,0.08)] backdrop-blur-md"
                  : "border-0 bg-transparent",
              )
            : "border-b border-border/70 bg-[var(--navigation)]",
        )}
      >
        <div className={cn("container-site relative flex items-center", homeBlend ? "h-[76px]" : "h-[72px]")}>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full text-foreground lg:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-label={t("nav.toggleNav")}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            {homeBlend && <div className="hidden w-[192px] shrink-0 xl:w-[220px] lg:block" aria-hidden />}
          </div>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex" aria-label={t("nav.mainNav")}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-2 text-[13px] font-medium text-foreground/80 transition-colors hover:text-foreground",
                  pathname === link.href && "text-foreground",
                )}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute -bottom-0.5 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-accent" />
                )}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center justify-end gap-1">
            <LanguageToggle className="mr-1 hidden sm:inline-flex" />
            <Link
              href="/menu"
              aria-label={t("nav.searchMenu")}
              className="hidden h-11 w-10 items-center justify-center text-foreground/80 hover:text-foreground sm:flex"
            >
              <Search size={19} strokeWidth={1.75} />
            </Link>
            {business.features.customerAccountsEnabled && (
              <Link
                href="/account"
                aria-label={t("nav.account")}
                className="hidden h-11 w-10 items-center justify-center text-foreground/80 hover:text-foreground sm:flex"
              >
                <UserRound size={19} strokeWidth={1.75} />
              </Link>
            )}
            {business.features.cartEnabled && (
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="relative flex h-11 w-10 items-center justify-center text-foreground/80 hover:text-foreground"
                aria-label={t("nav.openBag", { count })}
              >
                <ShoppingBag size={20} strokeWidth={1.75} />
                {count > 0 && (
                  <span className="absolute right-0.5 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-foreground">
                    {count}
                  </span>
                )}
              </button>
            )}
            {business.features.checkoutEnabled && !homeBlend && (
              <Button asChild size="small" variant="accent" className="ml-1 hidden rounded-full sm:inline-flex">
                <Link href="/order">{t("common.orderOnline")}</Link>
              </Button>
            )}
          </div>
        </div>

        {menuOpen && (
          <nav
            className={cn(
              "border-t border-border/80 px-5 pb-6 pt-3 lg:hidden",
              homeBlend && !homeHeaderSolid && "bg-background/96 backdrop-blur-md",
            )}
            aria-label={t("nav.mobileNav")}
          >
            <div className="mb-3 flex justify-end sm:hidden">
              <LanguageToggle />
            </div>
            {links.map((link) => (
              <Link
                onClick={() => setMenuOpen(false)}
                key={link.href}
                href={link.href}
                className="block border-b border-border/60 py-4 font-serif text-xl font-semibold"
              >
                {link.label}
              </Link>
            ))}
            {business.features.bookingEnabled && (
              <Link onClick={() => setMenuOpen(false)} href="/booking" className="block border-b border-border/60 py-4 font-serif text-xl font-semibold">
                {t("nav.book")}
              </Link>
            )}
          </nav>
        )}
      </header>
    </>
  );
}