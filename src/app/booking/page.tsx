import type { Metadata } from "next";
import { BookingForm } from "@/components/booking/booking-form";
import { BookingPageHero } from "@/components/booking/booking-page-hero";
import { requireFeature } from "@/lib/permissions/features";
import { demoBusiness } from "@/config/business";

export const metadata: Metadata = { title: "Book a Table" };

export default function BookingPage() {
  requireFeature(demoBusiness, "bookingEnabled");

  return (
    <>
      <BookingPageHero
        business={demoBusiness}
        eyebrow="Make yourself at home"
        title="Book your table."
        description="Reserve a cozy table for coffee and pastries, plan a small celebration, or tell us about a larger order — we’ll take care of the rest."
      />
      <div className="container-site home-section pb-16 lg:pb-20">
        <BookingForm />
      </div>
    </>
  );
}