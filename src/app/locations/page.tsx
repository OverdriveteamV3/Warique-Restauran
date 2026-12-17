import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { demoBusiness as b } from "@/config/business";
import { PageIntro } from "@/components/storefront/page-intro";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Visit Us" };

export default function LocationsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Visit us"
        title="Your table in Jackson Heights."
        description="Dine in for ceviche and pollo a la brasa, or order ahead for pickup."
      />
      <div className="container-site grid gap-12 pb-20 lg:grid-cols-2">
        <div className="relative min-h-[450px]">
          <Image
            src="/demo/gallery/warique-storefront.jpg"
            alt="Warique Restauran storefront"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="lg:py-8">
          <p className="eyebrow text-primary">37th Avenue</p>
          <h2 className="mt-3 font-serif text-4xl">{b.name}</h2>
          <div className="mt-7 space-y-4 text-sm">
            <p className="flex gap-3">
              <MapPin size={17} className="mt-1 shrink-0 text-primary" />
              {b.contact.address}
            </p>
            <a href={`tel:${b.contact.phone}`} className="flex gap-3">
              <Phone size={17} className="text-primary" />
              {b.contact.phone}
            </a>
            <a href={`mailto:${b.contact.email}`} className="flex gap-3">
              <Mail size={17} className="text-primary" />
              {b.contact.email}
            </a>
          </div>
          <div className="mt-8 max-w-md">
            {b.hours.map((hours) => (
              <div key={hours.day} className="flex justify-between border-b py-3 text-xs">
                <span>{hours.day}</span>
                <span>
                  {hours.opens} – {hours.closes}
                </span>
              </div>
            ))}
          </div>
          <Button asChild className="mt-8">
            <a href={b.contact.mapsUrl} target="_blank" rel="noreferrer">
              Get directions <ArrowUpRight size={14} />
            </a>
          </Button>
        </div>
      </div>
    </>
  );
}