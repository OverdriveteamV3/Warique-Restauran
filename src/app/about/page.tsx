import Image from "next/image";
import type { Metadata } from "next";
import { PageIntro } from "@/components/storefront/page-intro";
import { SectionHeading } from "@/components/ui/section-heading";
export const metadata: Metadata = { title: "Our Story" };
export default function AboutPage() { return <><PageIntro eyebrow="Our story" title="Made by hand. Rooted in the neighborhood." description="Morrow & Bloom began with a simple idea: everyday food deserves extraordinary care." /><div className="container-site relative aspect-[16/9] min-h-[360px] overflow-hidden rounded-2xl md:min-h-[400px] lg:min-h-[440px]">
        <Image
          src="/demo/gallery/cafe-storefront.jpg"
          alt="Café de Colombia Bakery storefront with bougainvillea and evening light"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-[center_42%]"
        />
      </div><section className="section-space"><div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]"><SectionHeading eyebrow="Why we’re here" title="A place for the everyday rituals." /><div className="max-w-xl text-[15px] leading-8 text-muted-foreground"><p>There is something special about a neighborhood café. The morning regulars. The warmth of the oven. The first sip before the day really begins.</p><p className="mt-5">Our kitchen works with time-honored methods and seasonal ingredients. Our coffee program is built around thoughtful sourcing and careful preparation. Everything we serve reflects the same belief: quality should feel generous, never fussy.</p><p className="mt-5">We are here for quiet mornings, impromptu meetings, weekend rituals, and the celebrations in between.</p></div></div></section></>; }
