import Link from "next/link";
import { PublicHeader, PublicFooter } from "@/components/site-chrome";
import { LoginForm } from "@/components/login-form";
import { isSupabaseConfigured } from "@/lib/config";
import { getCurrentUser } from "@/lib/data/store";
import { getServerLocale } from "@/lib/i18n-server";
import type { Locale } from "@/lib/i18n";

const LOGIN_COPY: Record<Locale, { title: string; subtitle: string; noAccount: string; signupHere: string }> = {
  ro: {
    title: "Conectare",
    subtitle: "Continuă pregătirea, verifică starea plăților sau intră la examen.",
    noAccount: "Nu ai cont?",
    signupHere: "Înscrie-te aici",
  },
  fr: {
    title: "Connexion",
    subtitle: "Poursuivez votre préparation, consultez vos paiements ou accédez à l'examen.",
    noAccount: "Pas encore de compte ?",
    signupHere: "Inscrivez-vous ici",
  },
  en: {
    title: "Sign in",
    subtitle: "Continue studying, check payment status, or enter the theory exam.",
    noAccount: "Don't have an account?",
    signupHere: "Sign up here",
  },
  es: {
    title: "Iniciar sesión",
    subtitle: "Continúa tu preparación, revisa tus pagos o entra al examen.",
    noAccount: "¿No tienes cuenta?",
    signupHere: "Inscríbete aquí",
  },
};

export const metadata = { title: "Conectare" };
export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const [{ next }, user, locale] = await Promise.all([searchParams, getCurrentUser(), getServerLocale()]);
  const c = LOGIN_COPY[locale];
  const nextPath = next && next.startsWith("/") ? next : "/tablou-de-bord";

  return (
    <>
      <PublicHeader loggedIn={Boolean(user)} />
      <main className="mx-auto max-w-md px-5 py-16">
        <h1 className="font-cond text-4xl font-bold">{c.title}</h1>
        <p className="mt-2 text-sm text-mute">{c.subtitle}</p>
        <div className="mt-6">
          <LoginForm nextPath={nextPath} localTestHint={!isSupabaseConfigured()} />
        </div>
        <p className="mt-4 text-center text-sm text-mute">
          {c.noAccount}{" "}
          <Link href="/inscriere" className="font-semibold text-sign underline underline-offset-4">
            {c.signupHere}
          </Link>
        </p>
      </main>
      <PublicFooter />
    </>
  );
}
