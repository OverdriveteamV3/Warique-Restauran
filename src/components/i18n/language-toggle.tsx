"use client";

import { cn } from "@/lib/utils";
import { type Locale } from "@/i18n/config";
import { useI18n } from "@/components/i18n/locale-provider";

type LanguageToggleProps = {
  className?: string;
  variant?: "header" | "admin";
};

export function LanguageToggle({ className, variant = "header" }: LanguageToggleProps) {
  const { locale, setLocale, switching, t } = useI18n();

  const options: { value: Locale; label: string }[] = [
    { value: "en", label: t("language.en") },
    { value: "es", label: t("language.es") },
  ];

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border p-0.5",
        variant === "header" ? "border-border/70 bg-background/80" : "border-[#E9E0D4] bg-white",
        className,
      )}
      role="group"
      aria-label={t("language.label")}
    >
      {options.map((option) => {
        const active = locale === option.value;
        return (
          <button
            key={option.value}
            type="button"
            disabled={switching}
            aria-pressed={active}
            onClick={() => setLocale(option.value)}
            className={cn(
              "min-h-8 min-w-[2.35rem] rounded-full px-2.5 text-[11px] font-semibold tracking-wide transition",
              active
                ? variant === "header"
                  ? "bg-foreground text-surface shadow-sm"
                  : "bg-[#3E2723] text-[#FAF6EF]"
                : variant === "header"
                  ? "text-foreground/65 hover:text-foreground"
                  : "text-[#625B55] hover:bg-[#F0EAE2]",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}