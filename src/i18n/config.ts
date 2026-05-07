import type { Locale } from "@/types";

export const locales: readonly Locale[] = ["uz", "ru", "en"] as const;

export const defaultLocale: Locale = "uz";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
