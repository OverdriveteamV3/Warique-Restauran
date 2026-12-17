import { featuresForPackage } from "@/config/features";
import { defaultTheme } from "@/config/theme";
import type { BusinessConfig } from "@/types/business";

export const demoBusiness: BusinessConfig = {
  id: "00000000-0000-4000-8000-000000000002",
  slug: "warique-restauran",
  name: "Warique Restauran",
  tagline: "Traditional Peruvian Cuisine",
  description:
    "Authentic Peruvian flavors in the heart of Jackson Heights — ceviche, lomo saltado, pollo a la brasa, and family recipes from the homeland.",
  businessType: "brunch_restaurant",
  logos: {
    primary: "/branding/warique-logo.png",
    favicon: "/branding/warique-logo.png",
  },
  colors: defaultTheme,
  typography: { heading: "Cormorant Garamond", body: "DM Sans" },
  hero: {
    eyebrow: "Bienvenidos",
    title: "Traditional Peruvian Cuisine",
    description:
      "Ceviche, anticuchos, ají de gallina, and rotisserie chicken — made with tradition in Jackson Heights, Queens.",
    image: "/demo/gallery/hero-warique.jpg",
    primaryLabel: "Order Online",
    primaryHref: "/order",
    secondaryLabel: "Book a Table",
    secondaryHref: "/booking",
  },
  gallery: [
    { src: "/demo/gallery/warique-storefront.jpg", alt: "Warique Restauran storefront on 37th Avenue" },
    { src: "/demo/products/ceviches.jpg", alt: "Fresh Peruvian ceviche with leche de tigre" },
    { src: "/demo/products/main-courses.jpg", alt: "Lomo saltado with rice and fries" },
    { src: "/demo/products/pollo-a-la-brasa.jpg", alt: "Pollo a la brasa rotisserie chicken" },
    { src: "/demo/products/seafood.jpg", alt: "Jalea Peruvian fried seafood platter" },
    { src: "/demo/products/desserts.jpg", alt: "Picarones with chancaca syrup" },
  ],
  contact: {
    email: "wariquerestaurant@gmail.com",
    phone: "(718) 440-9949",
    address: "90-04 37th Ave, Jackson Heights, NY 11372",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Warique+90-04+37th+Ave+Jackson+Heights+NY+11372",
  },
  hours: [
    { day: "Monday – Thursday", opens: "11:30 AM", closes: "9:00 PM" },
    { day: "Friday – Saturday", opens: "11:30 AM", closes: "10:00 PM" },
    { day: "Sunday", opens: "11:30 AM", closes: "9:00 PM" },
  ],
  social: {
    instagram: "https://www.instagram.com/wariquenyc/",
    facebook: "https://www.facebook.com/WariqueNYC/",
  },
  currency: "USD",
  timezone: "America/New_York",
  tax: { rateBasisPoints: 887, inclusive: false },
  seo: {
    title: "Warique Restauran | Traditional Peruvian Cuisine in Jackson Heights",
    description:
      "Peruvian ceviche, lomo saltado, pollo a la brasa, and more — dine in or order for pickup at 90-04 37th Ave, Queens.",
    ogImage: "/demo/gallery/warique-storefront.jpg",
    index: true,
  },
  footer: { copyright: "Warique Restauran. All rights reserved.", showOverdrive: true },
  policies: {
    privacy:
      "We collect only the information needed to provide orders, reservations, and customer support. We do not sell personal information. Payment details are processed by Stripe and are never stored on our servers.",
    terms:
      "Orders and reservations are subject to availability and confirmation. Menu items, prices, and opening hours may change. Please contact us promptly if you need help with an order.",
    refunds:
      "If something is not right with your order, contact us within 24 hours. Approved refunds are returned to the original payment method. Cancellation timing for bookings is shown during reservation.",
    accessibility:
      "We are committed to an accessible experience for every guest. If you encounter a barrier on this website or need assistance placing an order or booking, please contact our team.",
  },
  announcement: { enabled: false, text: "Pollo a la brasa, ceviche, and classics from the Peruvian table." },
  booking: {
    slotMinutes: 60,
    capacity: 40,
    maximumPartySize: 12,
    minimumNoticeMinutes: 120,
    advanceDays: 60,
    automaticApproval: true,
  },
  delivery: { minimumCents: 2500, feeCents: 500, freeThresholdCents: 7500, postalCodes: ["11372", "11373", "11374", "11377", "11101"] },
  pickup: { minimumPreparationMinutes: 25, maximumOrdersPerSlot: 10 },
  externalDelivery: [
    { label: "DoorDash", url: "https://www.doordash.com" },
    { label: "Uber Eats", url: "https://www.ubereats.com" },
  ],
  payment: { stripeConfigured: false, tippingEnabled: true },
  features: featuresForPackage("HOSPITALITY_PRO"),
  servicePackage: "HOSPITALITY_PRO",
  demo: true,
};