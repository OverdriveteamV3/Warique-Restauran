import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, description, align = "left", className }: { eyebrow?: string; title: string; description?: string; align?: "left" | "center"; className?: string }) {
  return <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
    {eyebrow && <p className="eyebrow mb-4 text-primary">{eyebrow}</p>}
    <h2 className="display-title text-balance text-[40px] md:text-[52px]">{title}</h2>
    {description && <p className="mt-5 max-w-xl text-[15px] leading-7 text-muted-foreground">{description}</p>}
  </div>;
}
