import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CartPageContent } from "@/components/cart/cart-page-content";
import { demoBusiness } from "@/config/business";
import { getServerI18n } from "@/i18n/server";

export const metadata: Metadata = { title: "Your Bag", robots: { index: false } };

export default async function CartPage() {
  if (!demoBusiness.features.cartEnabled) notFound();
  const { t } = await getServerI18n();

  return (
    <div className="container-site py-12 md:py-16">
      <p className="eyebrow text-primary">{t("cart.pageEyebrow")}</p>
      <h1 className="display-title mb-10 mt-4 text-[52px]">{t("cart.pageTitle")}</h1>
      <CartPageContent />
    </div>
  );
}