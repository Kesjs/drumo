"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, FieldInput, FieldLabel, NoticeBox } from "@/components/ui/primitives";
import type { Locale } from "@/lib/i18n";
import { useI18n } from "./i18n-provider";

const FORM_COPY: Record<
  Locale,
  {
    failed: string;
    netErr: string;
    idLabel: string;
    idPh: string;
    pwLabel: string;
    checking: string;
    submit: string;
    testTitle: string;
    candidate: string;
  }
> = {
  ro: {
    failed: "Autentificare eșuată.",
    netErr: "Eroare de rețea.",
    idLabel: "E-mail sau telefon",
    idPh: "nume@exemplu.ro",
    pwLabel: "Parolă",
    checking: "Se verifică...",
    submit: "Intră în cont",
    testTitle: "Conturi locale de testare:",
    candidate: "Candidat:",
  },
  fr: {
    failed: "Échec de la connexion.",
    netErr: "Erreur réseau.",
    idLabel: "E-mail ou téléphone",
    idPh: "nom@exemple.fr",
    pwLabel: "Mot de passe",
    checking: "Vérification...",
    submit: "Se connecter",
    testTitle: "Comptes locaux de test :",
    candidate: "Candidat :",
  },
  en: {
    failed: "Sign in failed.",
    netErr: "Network error.",
    idLabel: "Email or phone",
    idPh: "name@example.com",
    pwLabel: "Password",
    checking: "Signing in...",
    submit: "Sign in",
    testTitle: "Local test accounts:",
    candidate: "Candidate:",
  },
  es: {
    failed: "Error de autenticación.",
    netErr: "Error de red.",
    idLabel: "Correo o teléfono",
    idPh: "nombre@ejemplo.es",
    pwLabel: "Contraseña",
    checking: "Verificando...",
    submit: "Entrar en la cuenta",
    testTitle: "Cuentas locales de prueba:",
    candidate: "Candidato:",
  },
};

export function LoginForm({ nextPath, localTestHint }: { nextPath: string; localTestHint: boolean }) {
  const { locale } = useI18n();
  const c = FORM_COPY[locale];
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || c.failed);
      } else {
        const dest = data.user?.role === "admin" && nextPath === "/tablou-de-bord" ? "/admin" : nextPath;
        router.push(dest);
        router.refresh();
      }
    } catch {
      setError(c.netErr);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-lg border-2 border-asphalt bg-surface p-6">
      {error ? <NoticeBox tone="error">{error}</NoticeBox> : null}

      <div>
        <FieldLabel htmlFor="l-id">{c.idLabel}</FieldLabel>
        <FieldInput
          id="l-id"
          required
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder={c.idPh}
          className="mt-1.5"
        />
      </div>

      <div>
        <FieldLabel htmlFor="l-pw">{c.pwLabel}</FieldLabel>
        <FieldInput
          id="l-pw"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5"
        />
      </div>

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? c.checking : c.submit}
      </Button>

      {localTestHint ? (
        <div className="border-t border-line pt-4 text-xs text-mute">
          <p className="font-semibold text-asphalt">{c.testTitle}</p>
          <p className="mt-1">
            {c.candidate} <span className="font-mono text-asphalt">candidat@drumo.ro</span> /{" "}
            <span className="font-mono text-asphalt">Candidat2026!</span>
          </p>
          <p>
            Admin: <span className="font-mono text-asphalt">admin@drumo.ro</span> /{" "}
            <span className="font-mono text-asphalt">AdminDrumo2026!</span>
          </p>
        </div>
      ) : null}
    </form>
  );
}
