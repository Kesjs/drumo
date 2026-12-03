import Link from "next/link";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  CheckCircleIcon,
  CreditCardIcon,
  IdentificationIcon,
  LockOpenIcon,
  QrCodeIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/outline";
import { PublicHeader, PublicFooter } from "@/components/site-chrome";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/motion-kit";
import { getCurrentUser } from "@/lib/data/store";
import { btnPrimary, btnGhostDark, btnGhostLight } from "@/lib/ui";
import { getServerLocale } from "@/lib/i18n-server";
import type { Locale } from "@/lib/i18n";

export const metadata = { title: "Cum funcționează" };
export const dynamic = "force-dynamic";

const STAGE_ICONS = [CreditCardIcon, IdentificationIcon, BookOpenIcon, VideoCameraIcon];

const HOW_COPY: Record<
  Locale,
  {
    heroTitle: string;
    heroSubtitle: string;
    ctaStart: string;
    ctaCats: string;
    aside: [string, string][];
    stagesTitle: string;
    stagesSubtitle: string;
    stages: { phase: string; title: string; detail: string; gate: string }[];
    unlockTitle: string;
    unlockSubtitle: string;
    verifyCert: string;
    unlocks: { title: string; badge: string; items: string[] }[];
    chooseCat: string;
    exploreChapters: string;
  }
> = {
  ro: {
    heroTitle: "De la înscriere la atestat, fără surprize.",
    heroSubtitle:
      "Un singur parcurs verificat pe server: plătești o singură taxă pentru categoria aleasă, înveți în ritmul tău și susții examenul supravegheat când ești pregătit.",
    ctaStart: "Începe înscrierea",
    ctaCats: "Vezi categoriile și prețurile",
    aside: [
      ["Deblocare cursuri", "De la prima tranșă"],
      ["Deblocare examen", "Sold + KYC + Evaluare"],
      ["Livrare atestat QR", "Maximum 3 zile"],
    ],
    stagesTitle: "Cele 4 etape ale parcursului",
    stagesSubtitle:
      "Fiecare prag este calculat automat pe server, astfel încât să știi exact unde te afli și ce mai lipsește până la examen.",
    stages: [
      {
        phase: "Înscriere și plată",
        title: "Alegi categoria, confirmi datele și deblochezi cursurile",
        detail:
          "Selectezi categoria dorită (AM–DE) și vezi imediat suma exactă în RON sau EUR. Poți plăti integral sau în 2–3 tranșe: prima tranșă deblochează pe loc toate lecțiile și testele.",
        gate: "Acces imediat la capitole după prima tranșă",
      },
      {
        phase: "Verificare KYC",
        title: "Încarci actul de identitate și un selfie",
        detail:
          "Verificarea confirmă că persoana înscrisă este cea care susține examenul final. Fotografiile se păstrează criptat și fișierele sunt șterse automat la 30 de zile.",
        gate: "Obligatorie înainte de intrarea în sala de examen",
      },
      {
        phase: "Studiu și evaluare",
        title: "Capitole cu poze reale, audio și motor adaptiv",
        detail:
          "Fiecare capitol conține rezumat, lecție completă cu fotografii reale, redare audio și test. Evaluarea adaptivă revine pe capitolele unde mai greșești.",
        gate: "Prag de pregătire necesar pentru deblocarea examenului",
      },
      {
        phase: "Examen și atestat",
        title: "Examen supravegheat, rezultat pe loc și atestat cu QR",
        detail:
          "Cu taxa achitată integral, KYC aprobat și evaluarea trecută, intri când dorești în sala de examen: 60s per întrebare, cameră activă și atestat PDF cu cod QR în max. 3 zile.",
        gate: "Atestat verificabil public cu serie unică DR-XXXX-XXXX",
      },
    ],
    unlockTitle: "Ce se deblochează și când",
    unlockSubtitle:
      "Plătești integral sau în tranșe, fără abonament lunar. Iată exact accesul oferit la fiecare prag.",
    verifyCert: "Verifică un atestat emis",
    unlocks: [
      {
        title: "După prima tranșă",
        badge: "Deblocat imediat",
        items: [
          "Toate lecțiile pe capitole pentru categoria aleasă",
          "Fotografii reale din trafic și redare audio integrală",
          "Teste de capitol cu explicații legale pentru fiecare variantă",
          "Evaluare adaptivă și evaluare globală de pregătire",
        ],
      },
      {
        title: "După sold achitat, KYC și evaluare",
        badge: "Acces complet examen",
        items: [
          "Deblocarea sălii de examen teoretic supravegheat",
          "Extragere aleatorie din banca securizată de întrebări",
          "Scor afișat imediat și analiză completă pe întrebări",
          "Emitere atestat de reușită PermiStart cu cod QR în max. 3 zile",
        ],
      },
    ],
    chooseCat: "Alege categoria",
    exploreChapters: "Explorează capitolele de curs",
  },
  fr: {
    heroTitle: "De l'inscription à l'attestation, sans surprise.",
    heroSubtitle:
      "Un parcours clair vérifié côté serveur : réglez un tarif unique pour votre catégorie, étudiez à votre rythme et passez l'examen surveillé dès que vous êtes prêt.",
    ctaStart: "Commencer l'inscription",
    ctaCats: "Voir catégories et tarifs",
    aside: [
      ["Ouverture des cours", "Dès la 1re tranche"],
      ["Ouverture examen", "Solde + KYC + Évaluation"],
      ["Livraison QR", "Sous 3 jours maximum"],
    ],
    stagesTitle: "Les 4 étapes du parcours",
    stagesSubtitle:
      "Chaque seuil est suivi automatiquement pour que vous sachiez toujours où vous en êtes jusqu'à l'examen.",
    stages: [
      {
        phase: "Inscription & paiement",
        title: "Choisissez la catégorie et débloquez les chapitres",
        detail:
          "Sélectionnez votre catégorie (AM–DE) et consultez le montant exact en EUR ou RON. Payez en une fois ou en 2–3 tranches : la première ouvre immédiatement tous les cours.",
        gate: "Accès immédiat aux chapitres dès la première tranche",
      },
      {
        phase: "Vérification KYC",
        title: "Téléversez votre pièce d'identité et un selfie",
        detail:
          "La vérification confirme l'identité du candidat qui passe l'examen. Les justificatifs sont chiffrés et supprimés automatiquement sous 30 jours.",
        gate: "Requise avant d'entrer en salle d'examen",
      },
      {
        phase: "Étude & évaluation",
        title: "Chapitres avec photos réelles, audio et moteur adaptatif",
        detail:
          "Chaque chapitre inclut résumé, photos de route réelles, lecture audio et quiz expliqué. Le moteur adaptatif insiste sur vos lacunes.",
        gate: "Seuil de préparation requis pour l'examen final",
      },
      {
        phase: "Examen & attestation",
        title: "Examen surveillé, résultat immédiat et attestation QR",
        detail:
          "Solde réglé, KYC validé et évaluation réussie : entrez en examen quand vous le souhaitez (60s/question, caméra active) et recevez l'attestation QR sous 3 jours.",
        gate: "Attestation vérifiable avec numéro DR-XXXX-XXXX",
      },
    ],
    unlockTitle: "Ce qui se débloque à chaque étape",
    unlockSubtitle:
      "Paiement comptant ou en tranches, sans abonnement mensuel. Voici l'accès exact inclus.",
    verifyCert: "Vérifier une attestation",
    unlocks: [
      {
        title: "Après la première tranche",
        badge: "Débloqué de suite",
        items: [
          "Tous les chapitres dédiés à la catégorie choisie",
          "Photographies réelles et narration audio complète",
          "Quiz par chapitre avec explications juridiques",
          "Évaluation adaptative et test de préparation global",
        ],
      },
      {
        title: "Après solde, KYC et évaluation",
        badge: "Accès complet examen",
        items: [
          "Accès à la salle d'examen théorique surveillée",
          "Tirage aléatoire sécurisé depuis la banque officielle",
          "Résultat immédiat et correction détaillée",
          "Attestation PDF PermiStart avec QR sous 3 jours max.",
        ],
      },
    ],
    chooseCat: "Choisir une catégorie",
    exploreChapters: "Explorer les chapitres",
  },
  en: {
    heroTitle: "From enrollment to certificate, with zero surprises.",
    heroSubtitle:
      "One structured server-verified journey: pay a single fee per category, study at your own pace, and take the proctored exam when you're ready.",
    ctaStart: "Start enrollment",
    ctaCats: "View categories & fees",
    aside: [
      ["Courses unlock", "From 1st installment"],
      ["Exam unlock", "Paid + KYC + Readiness"],
      ["QR delivery", "Within 3 days max"],
    ],
    stagesTitle: "The 4 stages of the journey",
    stagesSubtitle:
      "Every milestone is tracked transparently so you always know what remains before entering the exam room.",
    stages: [
      {
        phase: "Signup & payment",
        title: "Pick your category, confirm details, and unlock courses",
        detail:
          "Choose any EU category (AM–DE) and see the exact fee in EUR or RON upfront. Pay in full or in 2–3 installments — the first payment unlocks all lessons immediately.",
        gate: "Instant chapter access after first installment",
      },
      {
        phase: "KYC verification",
        title: "Upload your ID document and selfie",
        detail:
          "Confirms that the enrolled candidate is the person sitting the final exam. Files are encrypted and automatically purged within 30 days.",
        gate: "Required before entering the exam room",
      },
      {
        phase: "Study & adaptive test",
        title: "Real-photo chapters, audio, and adaptive testing",
        detail:
          "Each chapter includes a clear summary, real traffic photos, audio narration, and explained quizzes. Adaptive training focuses on weak topics.",
        gate: "Readiness threshold required to unlock exam",
      },
      {
        phase: "Exam & QR certificate",
        title: "Proctored exam, instant score, and QR certificate",
        detail:
          "Once paid in full, KYC-approved, and ready, enter anytime (60s/question, active webcam) and get your QR-verifiable PDF within 3 days.",
        gate: "Publicly verifiable serial DR-XXXX-XXXX",
      },
    ],
    unlockTitle: "What unlocks at each milestone",
    unlockSubtitle:
      "Pay in full or in installments, with no monthly subscription. Here is the exact access included.",
    verifyCert: "Verify an issued certificate",
    unlocks: [
      {
        title: "After 1st installment",
        badge: "Unlocked immediately",
        items: [
          "All structured chapters for your chosen category",
          "Real traffic photography and full audio narration",
          "Chapter quizzes with legal article explanations",
          "Adaptive drilling and global readiness check",
        ],
      },
      {
        title: "After full payment, KYC & readiness",
        badge: "Full exam access",
        items: [
          "Proctored online theory exam room access",
          "Randomized secure draw from the question bank",
          "Instant Pass/Fail result and detailed breakdown",
          "QR PDF certificate emailed within 3 days",
        ],
      },
    ],
    chooseCat: "Choose category",
    exploreChapters: "Explore course chapters",
  },
  es: {
    heroTitle: "De la inscripción al certificado, sin sorpresas.",
    heroSubtitle:
      "Un recorrido claro verificado en servidor: pagas una sola tarifa por tu categoría, estudias a tu ritmo y haces el examen supervisado cuando estés listo.",
    ctaStart: "Empezar inscripción",
    ctaCats: "Ver categorías y tarifas",
    aside: [
      ["Apertura de cursos", "Desde la 1.ª cuota"],
      ["Apertura examen", "Saldo + KYC + Evaluación"],
      ["Envío QR", "Máximo 3 días"],
    ],
    stagesTitle: "Las 4 etapas del recorrido",
    stagesSubtitle:
      "Cada hito se calcula automáticamente para que sepas exactamente dónde estás antes del examen.",
    stages: [
      {
        phase: "Inscripción y pago",
        title: "Elige categoría, confirma tus datos y abre los cursos",
        detail:
          "Selecciona cualquier categoría europea (AM–DE) y consulta el importe exacto en EUR o RON. Paga al contado o en 2–3 cuotas: el primer pago abre todos los temas.",
        gate: "Acceso inmediato a capítulos tras la primera cuota",
      },
      {
        phase: "Verificación KYC",
        title: "Sube tu documento de identidad y un selfie",
        detail:
          "Confirma que el alumno inscrito es quien realiza el examen final. Los archivos se cifran y eliminan automáticamente a los 30 días.",
        gate: "Obligatoria antes de entrar al examen",
      },
      {
        phase: "Estudio y evaluación",
        title: "Capítulos con fotos reales, audio y motor adaptativo",
        detail:
          "Cada capítulo incluye resumen, fotos reales en carretera, audio y test con explicación legal. El motor adaptativo refuerza tus fallos.",
        gate: "Nivel mínimo requerido para desbloquear el examen",
      },
      {
        phase: "Examen y certificado",
        title: "Examen supervisado, nota al instante y certificado QR",
        detail:
          "Con el saldo pagado, KYC aprobado y evaluación superada, entra cuando quieras (60s/pregunta, cámara activa) y recibe tu PDF con QR en máx. 3 días.",
        gate: "Serie verificable públicamente DR-XXXX-XXXX",
      },
    ],
    unlockTitle: "Qué se desbloquea en cada paso",
    unlockSubtitle:
      "Paga al contado o en cuotas, sin suscripciones mensuales. Esto incluye cada fase.",
    verifyCert: "Verificar un certificado emitido",
    unlocks: [
      {
        title: "Tras la primera cuota",
        badge: "Acceso inmediato",
        items: [
          "Todos los capítulos de tu categoría elegida",
          "Fotografías reales de tráfico y narración en audio",
          "Tests por capítulo con base legal explicada",
          "Entrenamiento adaptativo y evaluación global",
        ],
      },
      {
        title: "Tras pago total, KYC y evaluación",
        badge: "Acceso total al examen",
        items: [
          "Acceso a la sala de examen teórico supervisado",
          "Selección aleatoria desde el banco seguro",
          "Resultado inmediato y revisión de respuestas",
          "Certificado PDF PermiStart con QR en máx. 3 días",
        ],
      },
    ],
    chooseCat: "Elegir categoría",
    exploreChapters: "Explorar capítulos del curso",
  },
};

export default async function HowItWorksPage() {
  const [user, locale] = await Promise.all([getCurrentUser(), getServerLocale()]);
  const c = HOW_COPY[locale];

  return (
    <>
      <PublicHeader loggedIn={Boolean(user)} />
      <main>
        <PageHero
          title={c.heroTitle}
          subtitle={c.heroSubtitle}
          image={{
            src: "/media/e79-baile-felix.webp",
            alt: "Drumul european E79 la Băile Felix cu indicatoare rutiere și marcaje",
            objectPosition: "object-[50%_55%]",
          }}
          actions={
            <>
              <Link href="/inscriere" className={btnPrimary}>
                {c.ctaStart}
              </Link>
              <Link href="/categorii" className={btnGhostDark}>
                {c.ctaCats}
              </Link>
            </>
          }
          aside={
            <div className="rounded-xl border border-white/20 bg-asphalt/90 p-5">
              <div className="space-y-3 divide-y divide-white/15 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/75">{c.aside[0][0]}</span>
                  <span className="font-mono font-semibold text-signal-light">{c.aside[0][1]}</span>
                </div>
                <div className="flex items-center justify-between gap-4 pt-3">
                  <span className="text-white/75">{c.aside[1][0]}</span>
                  <span className="font-mono font-semibold text-white">{c.aside[1][1]}</span>
                </div>
                <div className="flex items-center justify-between gap-4 pt-3">
                  <span className="text-white/75">{c.aside[2][0]}</span>
                  <span className="font-mono font-semibold text-white">{c.aside[2][1]}</span>
                </div>
              </div>
            </div>
          }
        />

        {/* Structured progression */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="max-w-2xl">
            <h2 className="font-cond text-3xl font-bold tracking-[-0.015em] text-asphalt sm:text-4xl">
              {c.stagesTitle}
            </h2>
            <p className="mt-3 text-base text-mute">{c.stagesSubtitle}</p>
          </div>

          <ol className="mt-10 divide-y divide-line border-y border-line">
            {c.stages.map(({ phase, title, detail, gate }, idx) => {
              const Icon = STAGE_ICONS[idx] ?? CreditCardIcon;
              return (
                <li key={phase} className="py-8">
                  <Reveal>
                    <div className="grid gap-6 lg:grid-cols-[0.34fr_0.66fr] lg:items-start">
                      <div className="flex items-center gap-3.5">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-white text-asphalt">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <div>
                          <div className="font-mono text-xs font-semibold text-sign">{phase}</div>
                          <div className="mt-0.5 text-sm font-medium text-mute">{gate}</div>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-cond text-2xl font-bold text-asphalt sm:text-3xl">{title}</h3>
                        <p className="mt-2.5 max-w-[65ch] text-base text-mute">{detail}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Two-column unlock comparison */}
        <section className="border-t border-line bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-cond text-3xl font-bold tracking-[-0.015em] text-asphalt sm:text-4xl">
                  {c.unlockTitle}
                </h2>
                <p className="mt-2 max-w-[60ch] text-base text-mute">{c.unlockSubtitle}</p>
              </div>
              <Link
                href="/verificare"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
              >
                <QrCodeIcon className="h-4 w-4" aria-hidden="true" />
                <span>{c.verifyCert}</span>
                <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid gap-7 md:grid-cols-2">
              {c.unlocks.map((block, idx) => (
                <div
                  key={block.title}
                  className={`rounded-xl border p-6 sm:p-8 ${
                    idx === 1 ? "border-asphalt bg-ink text-chalk" : "border-line bg-chalk text-asphalt"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-current/15 pb-4">
                    <h3 className="font-cond text-2xl font-bold">{block.title}</h3>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-mono text-xs font-semibold ${
                        idx === 1 ? "bg-signal text-white" : "bg-white text-asphalt border border-line"
                      }`}
                    >
                      <LockOpenIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{block.badge}</span>
                    </span>
                  </div>
                  <ul className="mt-5 space-y-3.5 text-sm">
                    {block.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircleIcon
                          className={`mt-0.5 h-5 w-5 shrink-0 ${idx === 1 ? "text-signal-light" : "text-ok"}`}
                          aria-hidden="true"
                        />
                        <span className={idx === 1 ? "text-chalk/90" : "text-asphalt"}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/categorii" className={btnPrimary}>
                {c.chooseCat}
              </Link>
              <Link href="/cursuri" className={btnGhostLight}>
                {c.exploreChapters}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
