import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function HeroLogo({
  src,
  name,
  size = "desktop",
  className,
}: {
  src: string;
  name: string;
  size?: "desktop" | "mobile" | "mobileHero";
  className?: string;
}) {
  const box =
    size === "desktop"
      ? "h-[192px] w-[192px] ring-[4px] xl:h-[220px] xl:w-[220px]"
      : size === "mobileHero"
        ? "h-[min(236px,58vw)] w-[min(236px,58vw)] max-h-[252px] max-w-[252px] ring-[4px] sm:h-[244px] sm:w-[244px]"
        : "h-[100px] w-[100px] ring-[3px]";

  return (
    <Link
      href="/"
      aria-label={`${name} home`}
      className={cn("hero-logo-mark inline-flex shrink-0 transition-transform duration-200 hover:scale-[1.02]", className)}
    >
      <span className={cn("logo-badge relative overflow-hidden rounded-full ring-accent", box)}>
        <Image
          src={src}
          alt=""
          fill
          priority
          quality={95}
          sizes={size === "desktop" ? "220px" : size === "mobileHero" ? "252px" : "100px"}
          className="object-contain p-0.5"
        />
      </span>
    </Link>
  );
}