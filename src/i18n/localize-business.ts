import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/get-messages";
import type { BusinessConfig } from "@/types/business";

export function localizeBusiness(business: BusinessConfig, locale: Locale): BusinessConfig {
  if (locale === "en") return business;
  const m = getMessages(locale).business;
  return {
    ...business,
    tagline: m.tagline,
    description: m.description,
    hero: {
      ...business.hero,
      eyebrow: m.hero.eyebrow,
      title: m.hero.title,
      description: m.hero.description,
      primaryLabel: m.hero.primaryLabel,
      secondaryLabel: m.hero.secondaryLabel,
    },
    announcement: business.announcement.enabled
      ? { ...business.announcement, text: m.announcement }
      : business.announcement,
    footer: { ...business.footer, copyright: m.footerCopyright },
    policies: {
      privacy: m.policies.privacy,
      terms: m.policies.terms,
      refunds: m.policies.refunds,
      accessibility: m.policies.accessibility,
    },
  };
}