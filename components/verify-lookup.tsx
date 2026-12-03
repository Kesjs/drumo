"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, FieldInput, FieldLabel } from "@/components/ui/primitives";
import { useI18n } from "./i18n-provider";
import type { Locale } from "@/lib/i18n";

const LOOKUP_COPY: Record<Locale, { label: string; placeholder: string; submit: string; invalid: string }> = {
  ro: {
    label: "Cod atestat",
    placeholder: "ex. DR-XXXX-XXXX",
    submit: "Verifică atestatul",
    invalid: "Introdu un cod valid în formatul DR-XXXX-XXXX.",
  },
  fr: {
    label: "Code de l'attestation",
    placeholder: "ex. DR-XXXX-XXXX",
    submit: "Vérifier l'attestation",
    invalid: "Saisissez un code valide au format DR-XXXX-XXXX.",
  },
  en: {
    label: "Certificate code",
    placeholder: "e.g. DR-XXXX-XXXX",
    submit: "Verify certificate",
    invalid: "Enter a valid code in the format DR-XXXX-XXXX.",
  },
  es: {
    label: "Código del certificado",
    placeholder: "ej. DR-XXXX-XXXX",
    submit: "Verificar certificado",
    invalid: "Introduce un código válido con el formato DR-XXXX-XXXX.",
  },
};

export function VerifyLookup() {
  const { locale } = useI18n();
  const c = LOOKUP_COPY[locale];
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = code.trim().toUpperCase();
    if (!/^DR-[0-9A-Z]{4}-[0-9A-Z]{4}$/.test(cleaned)) {
      setError(c.invalid);
      return;
    }
    setError(null);
    router.push(`/verificare/${encodeURIComponent(cleaned)}`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8">
      <div>
        <FieldLabel htmlFor="cert-code">{c.label}</FieldLabel>
        <FieldInput
          id="cert-code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder={c.placeholder}
          className="mt-1.5 font-mono uppercase"
          autoComplete="off"
        />
        {error ? <p className="mt-2 text-xs font-medium text-danger">{error}</p> : null}
      </div>
      <Button type="submit">{c.submit}</Button>
    </form>
  );
}
