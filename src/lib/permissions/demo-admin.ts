import "server-only";

import { cookies } from "next/headers";

export const DEMO_ADMIN_COOKIE = "bakery_demo_admin";

export function getDemoAdminPassword() {
  return process.env.DEMO_ADMIN_PASSWORD ?? "colombia-admin";
}

export async function hasDemoAdminSession() {
  const jar = await cookies();
  return jar.get(DEMO_ADMIN_COOKIE)?.value === "1";
}

export async function setDemoAdminSession() {
  const jar = await cookies();
  jar.set(DEMO_ADMIN_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export async function clearDemoAdminSession() {
  const jar = await cookies();
  jar.delete(DEMO_ADMIN_COOKIE);
}