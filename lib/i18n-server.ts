import "server-only";
import { cookies } from "next/headers";
import { getMessages, normalizeLocale, type Locale } from "@/lib/i18n";

export async function getServerLocale(): Promise<Locale> {
  try {
    const store = await cookies();
    return normalizeLocale(store.get("permistart_lang")?.value);
  } catch {
    return "ro";
  }
}

export async function getServerMessages() {
  const locale = await getServerLocale();
  return { locale, t: getMessages(locale) };
}
