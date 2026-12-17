import { featuresForPackage } from "@/config/features";
import { defaultTheme } from "@/config/theme";
import type { BusinessConfig } from "@/types/business";

export const demoBusiness: BusinessConfig = {
  id: "00000000-0000-4000-8000-000000000001",
  slug: "cafe-de-colombia",
  name: "Café de Colombia Bakery",
  tagline: "Authentic Colombian Bakery & Café",
  description: "Handmade Colombian pastries, fresh coffee, and café favorites baked every morning.",
  businessType: "bakery",
  logos: { primary: "/branding/cafe-de-colombia-logo.png" },
  colors: defaultTheme,
  typography: { heading: "Fraunces", body: "DM Sans" },
  hero: {
    eyebrow: "Hola, Bienvenidos",
    title: "Authentic Colombian Bakery & Café",
    description: "Freshly baked pastries, traditional flavors and Colombian coffee, made with tradition.",
    image: "/demo/gallery/hero-colombia.jpg",
    primaryLabel: "Order Online", primaryHref: "/order",
    secondaryLabel: "Book a Table", secondaryHref: "/booking",
  },
  gallery: [
    { src: "/demo/gallery/pastry-counter.jpg", alt: "Fresh pastries arranged at the café counter" },
    { src: "/demo/gallery/latte-art.jpg", alt: "A barista finishing a café latte" },
    { src: "/demo/gallery/bread-shelves.jpg", alt: "Naturally leavened loaves on wooden shelves" },
    { src: "/demo/gallery/cafe-seating.jpg", alt: "Warm and welcoming café seating" },
    { src: "/demo/gallery/baker.jpg", alt: "Baker preparing the morning's dough" },
    { src: "/demo/gallery/seasonal.jpg", alt: "Seasonal pastry on a ceramic plate" },
  ],
  contact: {
    email: "Colombiancoffeebk@gmail.com",
    phone: "(347) 730-4050",
    address: "83-03 37th Ave, Jackson Heights, NY 11372",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Caf%C3%A9+de+Colombia+Bakery+83-03+37th+Ave+Jackson+Heights+NY+11372",
  },
  hours: [
    { day: "Monday – Saturday", opens: "6:00 AM", closes: "10:00 PM" },
    { day: "Sunday", opens: "7:00 AM", closes: "9:00 PM" },
  ],
  social: {
    instagram: "https://www.instagram.com/cafedecolombiabakery/",
    facebook: "https://www.facebook.com/671684003267618",
  },
  currency: "USD",
  timezone: "America/New_York",
  tax: { rateBasisPoints: 887, inclusive: false },
  seo: {
    title: "Café de Colombia Bakery | Authentic Colombian Bakery & Café",
    description: "Colombian pastries, coffee, and breakfast favorites — baked fresh and ready for pickup or delivery.",
    ogImage: "/demo/gallery/cafe-hero.jpg", index: true,
  },
  footer: { copyright: "Café de Colombia Bakery. All rights reserved.", showOverdrive: true },
  policies: {
    privacy: "We collect only the information needed to provide orders, reservations, and customer support. We do not sell personal information. Payment details are processed by Stripe and are never stored on our servers.",
    terms: "Orders and reservations are subject to availability and confirmation. Menu items, prices, and opening hours may change. Please contact us promptly if you need help with an order.",
    refunds: "If something is not right with your order, contact us within 24 hours. Approved refunds are returned to the original payment method. Cancellation timing for bookings is shown during reservation.",
    accessibility: "We are committed to an accessible experience for every guest. If you encounter a barrier on this website or need assistance placing an order or booking, please contact our team.",
  },
  announcement: { enabled: false, text: "Freshly baked every morning. Order ahead for pickup." },
  booking: { slotMinutes: 60, capacity: 24, maximumPartySize: 10, minimumNoticeMinutes: 120, advanceDays: 60, automaticApproval: true },
  delivery: { minimumCents: 2000, feeCents: 500, freeThresholdCents: 6000, postalCodes: ["10001", "10002", "10003", "10011", "10012", "10013", "10014"] },
  pickup: { minimumPreparationMinutes: 20, maximumOrdersPerSlot: 8 },
  externalDelivery: [
    { label: "DoorDash", url: "https://www.doordash.com" },
    { label: "Uber Eats", url: "https://www.ubereats.com" },
  ],
  payment: { stripeConfigured: false, tippingEnabled: true },
  features: featuresForPackage("HOSPITALITY_PRO"),
  servicePackage: "HOSPITALITY_PRO",
  demo: true,
};
