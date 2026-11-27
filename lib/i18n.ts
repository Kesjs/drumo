import ro from "@/messages/ro.json";
import fr from "@/messages/fr.json";
import en from "@/messages/en.json";
import es from "@/messages/es.json";

export type Locale = "ro" | "fr" | "en" | "es";
export type Messages = typeof ro;

export const SUPPORTED_LOCALES: readonly Locale[] = ["ro", "fr", "en", "es"];

export function normalizeLocale(value: unknown): Locale {
  return value === "fr" || value === "en" || value === "es" || value === "ro" ? value : "ro";
}

const DICTIONARIES: Record<Locale, Messages> = { ro, fr, en, es };

export function getMessages(locale: Locale = "ro"): Messages {
  return DICTIONARIES[locale] ?? ro;
}

const INTL_LOCALE: Record<Locale, string> = {
  ro: "ro-RO",
  fr: "fr-FR",
  en: "en-GB",
  es: "es-ES",
};

export function formatLocaleDate(isoOrMs: string | number | Date, locale: Locale = "ro"): string {
  const d = isoOrMs instanceof Date ? isoOrMs : new Date(isoOrMs);
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(d);
}

export function formatRoDate(isoOrMs: string | number | Date): string {
  return formatLocaleDate(isoOrMs, "ro");
}

export function formatRoDateTime(isoOrMs: string | number | Date): string {
  const d = isoOrMs instanceof Date ? isoOrMs : new Date(isoOrMs);
  return new Intl.DateTimeFormat("ro-RO", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}
