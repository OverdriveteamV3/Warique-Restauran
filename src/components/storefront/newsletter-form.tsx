"use client";
import { ArrowRight } from "lucide-react";
import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const response = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: new FormData(form).get("email") }) });
    setMessage(response.ok ? "Thank you. You’re on the list." : "Please enter a valid email.");
    if (response.ok) form.reset();
  }
  return <form onSubmit={submit}><div className="flex border-b border-white/35"><label htmlFor="newsletter-email" className="sr-only">Email address</label><input id="newsletter-email" name="email" required type="email" placeholder="Email address" className="min-h-11 min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none" /><button className="flex w-11 items-center justify-end" aria-label="Subscribe"><ArrowRight size={17} /></button></div><p className="mt-2 min-h-4 text-xs text-white/65" aria-live="polite">{message}</p></form>;
}
