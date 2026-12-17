import Image from "next/image";
import type { Metadata } from "next";
import { PageIntro } from "@/components/storefront/page-intro";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = { title: "Our Story" };

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our story"
        title="Traditional Peruvian cuisine in Queens."
        description="Warique serves the flavors of Peru — ceviche, saltados, and pollo a la brasa — in the heart of Jackson Heights."
      />
      <div className="container-site relative aspect-[16/9] min-h-[360px] overflow-hidden rounded-2xl md:min-h-[400px] lg:min-h-[440px]">
        <Image
          src="/demo/gallery/warique-storefront.jpg"
          alt="Warique Restauran storefront on 37th Avenue"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-[center_42%]"
        />
      </div>
      <section className="section-space">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading eyebrow="Why we're here" title="A table for the neighborhood." />
          <div className="max-w-xl text-[15px] leading-8 text-muted-foreground">
            <p>
              In Jackson Heights, food is how communities stay connected. Warique was built to share Peruvian
              hospitality — the brightness of leche de tigre, the comfort of chaufa, and the celebration of pollo a la
              brasa.
            </p>
            <p className="mt-5">
              Our kitchen honors family recipes and regional classics: anticuchos from the street, ají de gallina from
              the Andes, jalea from the coast. Whether you dine in or order ahead, every plate is meant to taste like
              home.
            </p>
            <p className="mt-5">
              Visit us at 90-04 37th Ave for lunch, dinner, and the dishes that make Peruvian cuisine unforgettable.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}