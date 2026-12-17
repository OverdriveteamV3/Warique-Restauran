import Image from "next/image";
import type { Metadata } from "next";
import { demoBusiness } from "@/config/business";
import { PageIntro } from "@/components/storefront/page-intro";
import { requireFeature } from "@/lib/permissions/features";
export const metadata: Metadata = { title: "Gallery" };
export default function GalleryPage() { requireFeature(demoBusiness,"galleryEnabled"); return <><PageIntro eyebrow="Life at Warique" title="From our kitchen to your table." description="Ceviche, saltados, pollo a la brasa, and the neighborhood that gathers around them." /><div className="container-site grid auto-rows-[230px] grid-cols-2 gap-4 pb-20 md:auto-rows-[320px] md:grid-cols-3">{demoBusiness.gallery.map((image, index) => <div key={image.src} className={`relative overflow-hidden ${index % 3 === 0 ? "row-span-2" : ""}`}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover transition-transform duration-300 hover:scale-[1.02]" /></div>)}</div></>; }
