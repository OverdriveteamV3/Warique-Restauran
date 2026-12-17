import { cn } from "@/lib/utils";

type LocationMapProps = {
  address: string;
  className?: string;
  heightClassName?: string;
};

export function LocationMap({
  address,
  className,
  heightClassName = "h-[320px] xl:h-[380px]",
}: LocationMapProps) {
  const embedSrc = `https://www.google.com/maps?q=${encodeURIComponent(address)}&hl=en&z=16&output=embed`;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-[#E9E0D4] bg-[#FAF6EF] shadow-[0_12px_40px_-24px_rgba(62,39,35,0.35)]",
        className,
      )}
    >
      <iframe
        title={`Google Map: ${address}`}
        src={embedSrc}
        className={cn("w-full border-0", heightClassName)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}