import { NextResponse } from "next/server";
import {
  clearDemoAdminSession,
  getDemoAdminPassword,
  setDemoAdminSession,
} from "@/lib/permissions/demo-admin";
import { createServerSupabase } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createServerSupabase();
  if (supabase) {
    return NextResponse.json(
      { error: "Supabase auth is configured. Sign in with your staff account instead." },
      { status: 400 },
    );
  }

  const body = (await request.json()) as { password?: string };
  if (body.password !== getDemoAdminPassword()) {
    return NextResponse.json({ error: "Invalid password." }, { status: 401 });
  }

  await setDemoAdminSession();
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  await clearDemoAdminSession();
  return NextResponse.json({ ok: true });
}