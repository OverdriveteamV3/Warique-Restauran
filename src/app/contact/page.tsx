import type { Metadata } from "next";
import { demoBusiness as b } from "@/config/business";
import { PageIntro } from "@/components/storefront/page-intro";
import { ContactForm } from "@/components/storefront/contact-form";
export const metadata: Metadata = { title: "Contact" };
export default function ContactPage() { return <><PageIntro eyebrow="Say hello" title="We’d love to hear from you." description="Questions about an order, a celebration, or just what’s coming out of the oven? Send us a note." /><div className="container-site grid gap-12 pb-20 lg:grid-cols-[1fr_1.4fr] lg:gap-24"><div><h2 className="font-serif text-3xl">Find us here.</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">{b.contact.address}<br />{b.contact.phone}<br />{b.contact.email}</p><div className="mt-7">{b.hours.map((hours) => <p key={hours.day} className="border-b py-2 text-xs">{hours.day} · {hours.opens} – {hours.closes}</p>)}</div></div><ContactForm /></div></>; }
