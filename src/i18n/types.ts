import type { en } from "@/i18n/locales/en";

export type MessageShape<T> = {
  [K in keyof T]: T[K] extends string ? string : MessageShape<T[K]>;
};

export type Messages = MessageShape<typeof en>;