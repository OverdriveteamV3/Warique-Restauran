import { cookies } from "next/headers";
import { LOCALE_COOKIE, isLocale } from "@/i18n/config";

export async function POST(request: Request) {
  let body: { locale?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { locale } = body;
  if (!locale || !isLocale(locale)) {
    return Response.json({ error: "Invalid locale" }, { status: 400 });
  }

  const jar = await cookies();
  jar.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  return Response.json({ ok: true, locale });
}