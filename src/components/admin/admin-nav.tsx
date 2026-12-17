"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  CalendarDays,
  Image,
  LayoutDashboard,
  MapPin,
  Menu,
  Settings,
  ShoppingBag,
  Tags,
  TicketPercent,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { LanguageToggle } from "@/components/i18n/language-toggle";
import { useI18n } from "@/components/i18n/locale-provider";

const links = [
  ["overview", "/admin", LayoutDashboard],
  ["orders", "/admin/orders", ShoppingBag],
  ["bookings", "/admin/bookings", CalendarDays],
  ["menu", "/admin/menu", BookOpen],
  ["categories", "/admin/categories", Menu],
  ["customers", "/admin/customers", Users],
  ["events", "/admin/events", TicketPercent],
  ["locations", "/admin/locations", MapPin],
  ["discounts", "/admin/discounts", Tags],
  ["media", "/admin/media", Image],
  ["analytics", "/admin/analytics", BarChart3],
  ["settings", "/admin/settings", Settings],
] as const;

export function AdminNav() {
  const pathname = usePathname();
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="m-4 flex min-h-11 items-center gap-2 bg-white px-4 text-xs lg:hidden"
      >
        {open ? <X size={16} /> : <Menu size={16} />}
        {t("admin.mobileNav")}
      </button>
      <aside
        className={`${open ? "block" : "hidden"} flex min-h-screen flex-col border-r bg-[#FAF9F6] lg:flex`}
      >
        <div className="p-6">
          <p className="font-serif text-2xl">{t("admin.brandTitle")}</p>
          <p className="mt-1 text-[10px] uppercase tracking-widest text-[#857B72]">{t("admin.brandSubtitle")}</p>
          <LanguageToggle variant="admin" className="mt-4" />
        </div>
        <nav className="mt-3 flex-1 px-3">
          {links.map(([key, href, Icon]) => (
            <Link
              onClick={() => setOpen(false)}
              key={href}
              href={href}
              className={`mb-1 flex min-h-10 items-center gap-3 px-3 text-xs ${pathname === href ? "bg-[#E9E0D4] font-semibold text-[#8E4535]" : "text-[#625B55] hover:bg-[#F0EAE2]"}`}
            >
              <Icon size={16} strokeWidth={1.7} />
              {t(`admin.nav.${key}`)}
            </Link>
          ))}
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="mb-1 flex min-h-10 items-center gap-3 px-3 text-xs font-medium text-[#625B55] hover:bg-[#F0EAE2]"
          >
            <ArrowLeft size={16} strokeWidth={1.7} />
            {t("admin.backToSite")}
          </Link>
        </nav>
      </aside>
    </>
  );
}
