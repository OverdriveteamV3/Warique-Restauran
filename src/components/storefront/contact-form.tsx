"use client";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { PhoneInput } from "@/components/ui/phone-input";
export function ContactForm() {
  const [status, setStatus] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setStatus("Sending…"); const form = event.currentTarget; const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) }); setStatus(response.ok ? "Thank you. We’ll be in touch shortly." : "We couldn’t send your message. Please check the fields and try again."); if (response.ok) form.reset(); }
  return <form onSubmit={submit} className="space-y-5"><div className="grid gap-5 sm:grid-cols-2"><label className="text-xs">Full name<input name="name" required minLength={2} className="mt-2 min-h-12 w-full border bg-surface px-3 text-sm" /></label><label className="text-xs">Email address<input name="email" required type="email" className="mt-2 min-h-12 w-full border bg-surface px-3 text-sm" /></label></div><label className="block text-xs">Phone <span className="text-muted-foreground">(optional)</span><PhoneInput name="phone" className="mt-2 min-h-12 w-full border bg-surface px-3 text-sm" /></label><label className="block text-xs">How can we help?<textarea name="message" required minLength={10} maxLength={2000} rows={6} className="mt-2 w-full resize-y border bg-surface p-3 text-sm" /></label><Button type="submit" size="large">Send message</Button><p role="status" className="text-sm text-muted-foreground">{status}</p></form>;
}
