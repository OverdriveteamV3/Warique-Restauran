import type { Locale } from "@/i18n/config";
import { en } from "@/i18n/locales/en";
import { es } from "@/i18n/locales/es";
import { interpolate, resolveMessage } from "@/i18n/resolve";

import type { Messages } from "@/i18n/types";

export type { Messages } from "@/i18n/types";

const bundles: Record<Locale, Messages> = { en, es };

export function getMessages(locale: Locale): Messages {
  return bundles[locale] ?? bundles.en;
}

export function createTranslator(messages: Messages) {
  return function t(path: string, values?: Record<string, string | number>) {
    const raw = resolveMessage(messages as unknown as Record<string, unknown>, path);
    if (!raw) return path;
    return interpolate(raw, values);
  };
}