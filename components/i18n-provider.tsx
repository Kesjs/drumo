"use client";

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { getMessages, normalizeLocale, type Locale, type Messages } from "@/lib/i18n";

const STORAGE_KEY = "permistart_lang";
const CHANGE_EVENT = "permistart:lang-change";

interface I18nContextValue {
  locale: Locale;
  t: Messages;
  setLocale: (next: Locale) => void;
}

const I18nContext = createContext<I18nContextValue>({
  locale: "ro",
  t: getMessages("ro"),
  setLocale: () => {},
});

export function I18nProvider({
  initialLocale = "ro",
  children,
}: {
  initialLocale?: Locale;
  children: ReactNode;
}) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const next = normalizeLocale(saved);
        if (next !== locale) {
          setLocaleState(next);
          document.documentElement.lang = next;
          document.cookie = `${STORAGE_KEY}=${next}; path=/; max-age=31536000; samesite=lax`;
        }
      }
    } catch {
      // Ignore storage access failures
    }

    function onExternalChange(event: Event) {
      const next = normalizeLocale((event as CustomEvent<string>).detail);
      setLocaleState(next);
    }

    window.addEventListener(CHANGE_EVENT, onExternalChange);
    return () => window.removeEventListener(CHANGE_EVENT, onExternalChange);
    // Only run initial sync once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setLocale = useCallback(
    (next: Locale) => {
      const normalized = normalizeLocale(next);
      setLocaleState(normalized);
      try {
        window.localStorage.setItem(STORAGE_KEY, normalized);
        document.cookie = `${STORAGE_KEY}=${normalized}; path=/; max-age=31536000; samesite=lax`;
        document.documentElement.lang = normalized;
      } catch {
        // Ignore storage failures
      }
      window.dispatchEvent(new CustomEvent<Locale>(CHANGE_EVENT, { detail: normalized }));
      router.refresh();
    },
    [router],
  );

  return (
    <I18nContext.Provider value={{ locale, t: getMessages(locale), setLocale }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
