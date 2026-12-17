"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Home, ShoppingBag, UserRound, UtensilsCrossed } from "lucide-react";
import { useI18n } from "@/components/i18n/locale-provider";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { t } = useI18n();

  const items = [
    { href: "/", label: t("nav.home"), icon: Home, match: (p: string) => p === "/" },
    { href: "/menu", label: t("nav.menu"), icon: UtensilsCrossed, match: (p: string) => p.startsWith("/menu") },
    {
      href: "/order",
      label: t("nav.orderShort"),
      icon: ShoppingBag,
      match: (p: string) => p.startsWith("/order") || p.startsWith("/cart"),
    },
    { href: "/booking", label: t("nav.bookShort"), icon: CalendarDays, match: (p: string) => p.startsWith("/booking") },
    {
      href: "/account",
      label: t("nav.profile"),
      icon: UserRound,
      match: (p: string) => p.startsWith("/account") || p.startsWith("/login"),
    },
  ];
  if (pathname.startsWith("/admin")) return null;

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border/60 bg-surface/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_32px_rgba(74,55,40,0.08)] backdrop-blur-md lg:hidden"
      aria-label={t("nav.mobileNav")}
    >
      <ul className="mx-auto flex max-w-lg items-stretch justify-between">
        {items.map(({ href, label, icon: Icon, match }) => {
          const active = match(pathname);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                className={cn(
                  "flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[10px] font-medium transition-colors",
                  active ? "text-accent" : "text-muted-foreground",
                )}
              >
                <Icon size={20} strokeWidth={active ? 2.25 : 1.75} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}