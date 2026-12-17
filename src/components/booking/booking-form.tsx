"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Cake, Coffee, PartyPopper, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { demoBusiness as b } from "@/config/business";
import { cn } from "@/lib/utils";
import { PhoneInput } from "@/components/ui/phone-input";

const today = new Date().toISOString().split("T")[0];
const maximumDate = new Date(Date.now() + b.booking.advanceDays * 86400000).toISOString().split("T")[0];

const steps = ["Experience", "Date", "Time", "Guests", "Details", "Review"] as const;

const types = [
  {
    id: "table",
    name: "Table reservation",
    copy: "Coffee, pastries, or brunch — we’ll save you a spot.",
    Icon: Coffee,
  },
  {
    id: "private",
    name: "Private gathering",
    copy: "Birthdays, reunions, and small celebrations with your group.",
    Icon: PartyPopper,
  },
  {
    id: "cart",
    name: "Special event order",
    copy: "Large pastry orders or café service for your event — we’ll follow up to plan details.",
    Icon: Cake,
  },
] as const;

export function BookingForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [type, setType] = useState("table");
  const [date, setDate] = useState("");
  const [partySize, setPartySize] = useState(2);
  const [slots, setSlots] = useState<string[]>([]);
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function findSlots(nextDate = date, size = partySize) {
    if (!nextDate) return;
    setLoading(true);
    const response = await fetch("/api/bookings/availability", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date: nextDate, partySize: size }),
    });
    const data = await response.json();
    setSlots(data.slots ?? []);
    setTime("");
    setLoading(false);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": crypto.randomUUID() },
      body: JSON.stringify({ ...values, type, date, time, partySize }),
    });
    const data = await response.json();
    if (response.ok || response.status === 202) router.push(data.confirmationUrl);
    else {
      setError(data.error);
      setLoading(false);
    }
  }

  const inputClass =
    "mt-2 min-h-12 w-full rounded-xl border border-border/80 bg-surface px-4 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25";

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.38fr)] lg:gap-12 xl:gap-16">
      <div className="card-elevated border border-border/40 p-6 md:p-8">
        <BookingStepper current={step} />

        {step === 1 && (
          <section className="mt-8">
            <h2 className="font-serif text-2xl font-semibold text-[#3E2723] md:text-3xl">What are we planning?</h2>
            <p className="mt-2 text-sm text-muted-foreground">Pick the visit that fits your day.</p>
            <div className="mt-6 space-y-3">
              {types.map((item) => {
                const selected = type === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setType(item.id)}
                    className={cn(
                      "flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition",
                      selected
                        ? "border-accent bg-accent/10 shadow-[0_8px_24px_rgba(255,184,0,0.12)]"
                        : "border-border/70 bg-surface hover:border-foreground/20",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
                        selected ? "bg-accent text-foreground" : "bg-secondary text-foreground/80",
                      )}
                    >
                      <item.Icon size={20} strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0">
                      <span className="font-serif text-xl font-semibold text-foreground">{item.name}</span>
                      <span className="mt-1 block text-sm leading-snug text-muted-foreground">{item.copy}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="mt-8">
            <h2 className="font-serif text-2xl font-semibold text-[#3E2723] md:text-3xl">Choose your date</h2>
            <p className="mt-2 text-sm text-muted-foreground">We accept reservations up to {b.booking.advanceDays} days ahead.</p>
            <label className="mt-6 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Date
              <input
                type="date"
                aria-label="Choose your date"
                min={today}
                max={maximumDate}
                value={date}
                onChange={(event) => {
                  setDate(event.target.value);
                  findSlots(event.target.value);
                }}
                className={inputClass}
              />
            </label>
          </section>
        )}

        {step === 3 && (
          <section className="mt-8">
            <h2 className="font-serif text-2xl font-semibold text-[#3E2723] md:text-3xl">Pick a time</h2>
            <p className="mt-2 text-sm text-muted-foreground">Available times for {date || "your selected date"}.</p>
            {loading ? (
              <p className="mt-8 text-sm text-muted-foreground">Checking availability…</p>
            ) : slots.length ? (
              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                {slots.map((slot) => {
                  const selected = time === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={cn(
                        "min-h-11 rounded-full border text-sm font-medium transition",
                        selected
                          ? "border-foreground bg-foreground text-surface"
                          : "border-border/80 bg-surface hover:border-accent hover:bg-accent/10",
                      )}
                    >
                      {new Date(`2026-01-01T${slot}`).toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-dashed border-border bg-surface/80 p-6 text-sm leading-6 text-muted-foreground">
                No times are available for this date and party size. Try another day or adjust your group size.
              </div>
            )}
          </section>
        )}

        {step === 4 && (
          <section className="mt-8">
            <h2 className="font-serif text-2xl font-semibold text-[#3E2723] md:text-3xl">How many guests?</h2>
            <label className="mt-6 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Party size
              <select
                value={partySize}
                onChange={(event) => {
                  const size = Number(event.target.value);
                  setPartySize(size);
                  findSlots(date, size);
                }}
                className={inputClass}
              >
                {Array.from({ length: b.booking.maximumPartySize }, (_, index) => index + 1).map((size) => (
                  <option key={size} value={size}>
                    {size} {size === 1 ? "guest" : "guests"}
                  </option>
                ))}
              </select>
            </label>
            <p className="mt-4 text-sm text-muted-foreground">
              For more than {b.booking.maximumPartySize} guests, please call{" "}
              <a href={`tel:${b.contact.phone.replace(/\D/g, "")}`} className="font-medium text-foreground underline-offset-2 hover:underline">
                {b.contact.phone}
              </a>
              .
            </p>
          </section>
        )}

        <form onSubmit={submit} id="booking-details">
          {(step === 5 || step === 6) && (
            <section className="mt-8">
              <h2 className="font-serif text-2xl font-semibold text-[#3E2723] md:text-3xl">
                {step === 5 ? "Your details" : "Review & confirm"}
              </h2>
              <div className={cn("mt-6 space-y-4", step === 6 && "pointer-events-none opacity-80")}>
                <label className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Full name
                  <input name="name" required minLength={2} className={inputClass} />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Email
                    <input name="email" required type="email" className={inputClass} />
                  </label>
                  <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Phone
                    <PhoneInput name="phone" required className={inputClass} />
                  </label>
                </div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Notes or special requests
                  <textarea name="notes" rows={4} maxLength={1000} className={cn(inputClass, "resize-y py-3")} />
                </label>
              </div>
              {step === 6 && (
                <div className="mt-6 rounded-2xl border border-border/70 bg-[#FAF6EF] p-5 text-sm">
                  <p className="font-serif text-2xl font-semibold text-[#3E2723]">
                    {types.find((item) => item.id === type)?.name}
                  </p>
                  <p className="mt-3 flex items-center gap-2 text-foreground/90">
                    <CalendarDays size={16} className="text-accent" />
                    {date} at {time}
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-foreground/90">
                    <UsersRound size={16} className="text-accent" />
                    {partySize} guests
                  </p>
                </div>
              )}
            </section>
          )}
        </form>

        {error && (
          <p role="alert" className="mt-5 rounded-xl border border-error/30 bg-error/5 px-4 py-3 text-sm text-error">
            {error}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-6">
          {step > 1 ? (
            <Button type="button" variant="outline" onClick={() => setStep(step - 1)}>
              Back
            </Button>
          ) : (
            <span />
          )}
          {step < 6 ? (
            <Button
              key="next"
              type="button"
              variant="accent"
              disabled={(step === 2 && !date) || (step === 3 && !time)}
              onClick={() => setStep(step + 1)}
            >
              Continue
            </Button>
          ) : (
            <Button key="submit" type="submit" form="booking-details" variant="accent" disabled={loading}>
              {loading ? "Submitting…" : "Request reservation"}
            </Button>
          )}
        </div>
      </div>

      <aside className="h-fit lg:sticky lg:top-24">
        <div className="rounded-2xl border border-[#FFBF00]/30 bg-[#3E2723] p-6 text-[#FAF6EF]">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#FFBF00] uppercase">Good to know</p>
          <ul className="mt-4 space-y-4 text-sm leading-6 text-[#FAF6EF]/78">
            <li>
              Table reservations are held for {b.booking.slotMinutes} minutes. Your booking is confirmed once you receive
              confirmation from our team.
            </li>
            <li>
              Same-day requests or parties larger than {b.booking.maximumPartySize}? Call{" "}
              <a href={`tel:${b.contact.phone.replace(/\D/g, "")}`} className="font-medium text-[#FFBF00] hover:underline">
                {b.contact.phone}
              </a>
              .
            </li>
            <li>Please give us at least 24 hours notice if you need to cancel or change your reservation.</li>
          </ul>
          <p className="mt-5 text-xs leading-5 text-[#FAF6EF]/55">
            {b.contact.address}
          </p>
        </div>
      </aside>
    </div>
  );
}

function BookingStepper({ current }: { current: number }) {
  return (
    <nav aria-label="Booking progress">
      <ol className="grid grid-cols-6 gap-1 sm:gap-2">
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          const complete = current > stepNumber;
          const active = current === stepNumber;
          return (
            <li key={label} className="flex flex-col items-center gap-1.5 text-center">
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold transition sm:h-9 sm:w-9",
                  active && "bg-accent text-foreground shadow-[0_4px_14px_rgba(255,184,0,0.35)]",
                  complete && !active && "bg-foreground text-surface",
                  !active && !complete && "border border-border/80 bg-surface text-muted-foreground",
                )}
              >
                {complete ? "✓" : stepNumber}
              </span>
              <span
                className={cn(
                  "hidden text-[10px] font-medium leading-tight sm:block",
                  active ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}