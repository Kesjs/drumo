import Link from "next/link";
import { CheckCircleIcon, ExclamationTriangleIcon, QrCodeIcon, XCircleIcon } from "@heroicons/react/24/outline";
import { PublicHeader, PublicFooter } from "@/components/site-chrome";
import { PageHero } from "@/components/page-hero";
import { VerifyLookup } from "@/components/verify-lookup";
import { CertMock } from "@/components/mockups";
import { getCurrentUser } from "@/lib/data/store";
import { getServerLocale } from "@/lib/i18n-server";
import type { Locale } from "@/lib/i18n";
import { btnGhostDark } from "@/lib/ui";

export const metadata = { title: "Verificare atestat" };
export const dynamic = "force-dynamic";

const VERIFY_COPY: Record<
  Locale,
  {
    heroTitle: string;
    heroSubtitle: string;
    ctaCats: string;
    asideTitle: string;
    asideBody: string;
    formTitle: string;
    formDescBefore: string;
    formDescAfter: string;
    specimenNote: string;
    outcomes: Array<{ title: string; body: string }>;
  }
> = {
  ro: {
    heroTitle: "Verificare publică a atestatului PermiStart.",
    heroSubtitle:
      "Oricine — instructor, școală de șoferi sau angajator — poate verifica gratuit autenticitatea unui atestat folosind codul unic DR-XXXX-XXXX sau codul QR.",
    ctaCats: "Vezi categoriile disponibile",
    asideTitle: "Verificare instantanee, fără cont",
    asideBody: "Nu este necesară autentificarea. Rezultatul interoghează direct registrul de atestate emise.",
    formTitle: "Introdu codul de pe document",
    formDescBefore: "Codul are formatul",
    formDescAfter: "și apare în colțul din dreapta sus al fișierului PDF sau sub codul QR.",
    specimenNote:
      "Specimen ilustrativ. Atestatul de reușită PermiStart confirmă pregătirea teoretică pe platformă; nu este permis de conducere oficial.",
    outcomes: [
      {
        title: "Valid / Admis",
        body: "Afișează numele titularului, categoria de permis pregătită, scorul obținut și data emiterii.",
      },
      {
        title: "Reținut sau Revocat",
        body: "Semnalează clar că documentul este suspendat temporar pentru verificare sau a fost invalidat.",
      },
      {
        title: "Cod inexistent",
        body: "Confirmă imediat că seria introdusă nu corespunde niciunui atestat emis de PermiStart.",
      },
    ],
  },
  fr: {
    heroTitle: "Vérification publique d'une attestation PermiStart.",
    heroSubtitle:
      "Tout moniteur, auto-école ou employeur peut vérifier gratuitement l'authenticité d'une attestation via le numéro DR-XXXX-XXXX ou le code QR.",
    ctaCats: "Voir les catégories",
    asideTitle: "Contrôle instantané, sans compte",
    asideBody: "Aucune connexion requise : la recherche interroge directement notre registre des attestations émises.",
    formTitle: "Saisissez le numéro du document",
    formDescBefore: "Le code suit le format",
    formDescAfter: "et figure en haut à droite du PDF ainsi que sous le code QR.",
    specimenNote:
      "Spécimen illustratif. L'attestation PermiStart confirme votre réussite sur la plateforme et ne remplace pas un permis officiel.",
    outcomes: [
      {
        title: "Valide / Admis",
        body: "Affiche le nom du titulaire, la catégorie préparée, le score obtenu et la date d'émission.",
      },
      {
        title: "Suspendue ou révoquée",
        body: "Indique clairement si le document fait l'objet d'un contrôle ou a été invalidé.",
      },
      {
        title: "Code introuvable",
        body: "Confirme immédiatement qu'aucune attestation émise par PermiStart ne correspond à cette série.",
      },
    ],
  },
  en: {
    heroTitle: "Public verification of a PermiStart certificate.",
    heroSubtitle:
      "Anyone — instructor, driving school or employer — can verify a certificate's authenticity free of charge using its DR-XXXX-XXXX code or QR.",
    ctaCats: "View available categories",
    asideTitle: "Instant check, no account needed",
    asideBody: "No login required. Results query the live registry of issued PermiStart certificates.",
    formTitle: "Enter the document code",
    formDescBefore: "The code uses the format",
    formDescAfter: "and appears in the top-right corner of the PDF or beneath the QR code.",
    specimenNote:
      "Illustrative specimen. The PermiStart certificate proves completion on the platform and is not an official driving licence.",
    outcomes: [
      {
        title: "Valid / Passed",
        body: "Shows the holder's name, prepared category, exam score and issue date.",
      },
      {
        title: "Held or Revoked",
        body: "Clearly signals if the document is temporarily suspended for review or invalidated.",
      },
      {
        title: "Code not found",
        body: "Immediately confirms that the entered serial matches no issued certificate.",
      },
    ],
  },
  es: {
    heroTitle: "Verificación pública del certificado PermiStart.",
    heroSubtitle:
      "Cualquier instructor, autoescuela o empresa puede comprobar gratis la autenticidad de un certificado con el código DR-XXXX-XXXX o el QR.",
    ctaCats: "Ver categorías disponibles",
    asideTitle: "Comprobación al instante, sin cuenta",
    asideBody: "No hace falta iniciar sesión. La consulta accede directamente al registro de certificados emitidos.",
    formTitle: "Introduce el código del documento",
    formDescBefore: "El código tiene el formato",
    formDescAfter: "y aparece arriba a la derecha del PDF o debajo del código QR.",
    specimenNote:
      "Ejemplo ilustrativo. El certificado PermiStart acredita tu preparación en la plataforma y no sustituye al carné oficial.",
    outcomes: [
      {
        title: "Válido / Aprobado",
        body: "Muestra el nombre del titular, categoría, puntuación y fecha de emisión.",
      },
      {
        title: "Retenido o Revocado",
        body: "Señala claramente si el documento está suspendido para revisión o invalidado.",
      },
      {
        title: "Código inexistente",
        body: "Confirma al instante que la serie introducida no corresponde a ningún certificado emitido.",
      },
    ],
  },
};

const OUTCOME_META = [
  { Icon: CheckCircleIcon, tone: "text-ok" },
  { Icon: ExclamationTriangleIcon, tone: "text-sign" },
  { Icon: XCircleIcon, tone: "text-danger" },
] as const;

export default async function VerifyIndexPage() {
  const [user, locale] = await Promise.all([getCurrentUser(), getServerLocale()]);
  const c = VERIFY_COPY[locale];

  return (
    <>
      <PublicHeader loggedIn={Boolean(user)} />
      <main>
        <PageHero
          title={c.heroTitle}
          subtitle={c.heroSubtitle}
          image={{
            src: "/media/calea-victoriei.webp",
            alt: c.heroTitle,
            objectPosition: "object-[50%_55%]",
          }}
          actions={
            <Link href="/categorii" className={btnGhostDark}>
              {c.ctaCats}
            </Link>
          }
          aside={
            <div className="rounded-2xl border border-white/20 bg-asphalt/90 p-5 text-sm">
              <div className="flex items-center gap-3 font-semibold text-white">
                <QrCodeIcon className="h-5 w-5 text-signal-light" aria-hidden="true" />
                <span>{c.asideTitle}</span>
              </div>
              <p className="mt-2 text-white/80">{c.asideBody}</p>
            </div>
          }
        />

        <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-8">
              <div>
                <h2 className="font-cond text-3xl font-bold tracking-[-0.015em] text-asphalt sm:text-4xl">
                  {c.formTitle}
                </h2>
                <p className="mt-2 max-w-[54ch] text-base text-mute">
                  {c.formDescBefore}{" "}
                  <span className="font-mono font-medium text-asphalt">DR-XXXX-XXXX</span> {c.formDescAfter}
                </p>
              </div>

              <VerifyLookup />

              <div className="divide-y divide-line rounded-2xl border border-line bg-white shadow-card">
                {c.outcomes.map((out, idx) => {
                  const meta = OUTCOME_META[idx] ?? OUTCOME_META[0];
                  const Icon = meta.Icon;
                  return (
                    <div key={out.title} className="flex items-start gap-3.5 p-5">
                      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${meta.tone}`} aria-hidden="true" />
                      <div>
                        <h3 className="font-cond text-lg font-bold text-asphalt">{out.title}</h3>
                        <p className="mt-0.5 text-sm text-mute">{out.body}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <CertMock />
              <p className="text-xs leading-relaxed text-mute">{c.specimenNote}</p>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
