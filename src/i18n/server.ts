import "server-only";

import { cookies } from "next/headers";
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale, type Locale } from "@/i18n/config";
import { createTranslator, getMessages } from "@/i18n/get-messages";

export async function getLocale(): Promise<Locale> {
  const jar = await cookies();
  const value = jar.get(LOCALE_COOKIE)?.value;
  return value && isLocale(value) ? value : DEFAULT_LOCALE;
}

export async function getServerI18n() {
  const locale = await getLocale();
  const messages = getMessages(locale);

  const t = createTranslator(messages);

  return { locale, messages, t };
}

export type TranslateFn = ReturnType<typeof createTranslator>;