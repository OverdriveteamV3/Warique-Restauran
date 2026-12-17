"use client";

import { useI18n } from "@/components/i18n/locale-provider";

export function SkipToContent() {
  const { t } = useI18n();
  return (
    <a href="#main-content" className="fixed left-3 top-3 z-[100] -translate-y-20 bg-surface p-3 focus:translate-y-0">
      {t("common.skipToContent")}
    </a>
  );
}