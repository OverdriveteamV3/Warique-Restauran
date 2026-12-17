export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="container-site py-12 md:py-20"><p className="eyebrow text-primary">{eyebrow}</p><h1 className="display-title mt-4 max-w-4xl text-[52px] md:text-[76px]">{title}</h1>{description && <p className="mt-6 max-w-xl text-sm leading-7 text-muted-foreground">{description}</p>}</div>;
}
