import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/checkout-form"; import { notFound } from "next/navigation"; import { demoBusiness } from "@/config/business";
export const metadata: Metadata = { title: "Checkout", robots: { index: false } };
export default function CheckoutPage() { if(!demoBusiness.features.checkoutEnabled)notFound(); return <div className="container-site py-12 md:py-16"><p className="eyebrow text-primary">Secure checkout</p><h1 className="display-title mb-12 mt-4 text-[52px]">Almost yours.</h1><CheckoutForm /></div>; }
