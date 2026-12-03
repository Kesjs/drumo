import Link from "next/link";
import {
  ClockIcon,
  DocumentCheckIcon,
  ShieldCheckIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/outline";
import { PublicHeader, PublicFooter } from "@/components/site-chrome";
import { PageHero } from "@/components/page-hero";
import { ExamMock } from "@/components/mockups";
import { getCurrentUser } from "@/lib/data/store";
import { getServerLocale } from "@/lib/i18n-server";
import type { Locale } from "@/lib/i18n";
import { btnPrimary, btnGhostDark } from "@/lib/ui";

export const metadata = { title: "Examen online supravegheat" };
export const dynamic = "force-dynamic";

const EXAM_COPY: Record<
  Locale,
  {
    heroTitle: string;
    heroSubtitle: string;
    ctaUser: string;
    ctaGuest: string;
    ctaCats: string;
    asideQLabel: string;
    asideQVal: string;
    asideTimeLabel: string;
    asideTimeVal: string;
    asideResLabel: string;
    asideResVal: string;
    rulesTitle: string;
    rulesSubtitle: string;
    rules: Array<{ title: string; body: string }>;
    gatesTitle: string;
    gatesSubtitle: string;
    gatesBtnUser: string;
    gatesBtnGuest: string;
    gates: Array<{ title: string; detail: string }>;
  }
> = {
  ro: {
    heroTitle: "Condiții reale de examen, supravegheate cap-coadă.",
    heroSubtitle:
      "Tu alegi momentul în care intri în sala de examen, însă cronometrul, selecția întrebărilor și monitorizarea integrității sunt aplicate strict pe server.",
    ctaUser: "Verifică eligibilitatea",
    ctaGuest: "Începe înscrierea",
    ctaCats: "Vezi structura pe categorii",
    asideQLabel: "Întrebări examen",
    asideQVal: "20 (AM/A) · 26 (B/C/D)",
    asideTimeLabel: "Timp pe întrebare",
    asideTimeVal: "60 secunde · fix",
    asideResLabel: "Rezultat și explicații",
    asideResVal: "Afișate pe loc",
    rulesTitle: "Regulile sălii de examen",
    rulesSubtitle:
      "Interfața elimină orice element care distrage atenția și aplică aceleași reguli de timp și ordine ca într-un examen oficial.",
    rules: [
      {
        title: "60 secunde pe întrebare, fără întoarcere",
        body: "Fiecare întrebare are cronometru măsurat pe server. La expirarea timpului, sesiunea avansează automat.",
      },
      {
        title: "Cameră activă și jurnalizare antifraudă",
        body: "Camera rămâne activă pe durata examenului, iar părăsirea filei sau pierderea focusului se înregistrează automat.",
      },
      {
        title: "Extragere aleatorie și rezultat instant",
        body: "Primești un set unic de întrebări, citire audio opțională, scor imediat la finalizare și atestat QR în max. 3 zile.",
      },
    ],
    gatesTitle: "Cele 3 condiții de deblocare",
    gatesSubtitle:
      "Nu intri în examen la întâmplare: sistemul verifică automat că ești pregătit și că profilul tău este validat complet.",
    gatesBtnUser: "Deschide briefing-ul examenului",
    gatesBtnGuest: "Începe pregătirea",
    gates: [
      {
        title: "Identitate verificată (KYC)",
        detail: "Actul de identitate și selfie-ul sunt aprobate pentru sesiunea curentă.",
      },
      {
        title: "Taxă achitată integral",
        detail: "Toate tranșele pentru categoria aleasă sunt finalizate fără restanțe.",
      },
      {
        title: "Evaluare globală trecută",
        detail: "Ai atins pragul minim de pregătire stabilit pentru categoria ta.",
      },
    ],
  },
  fr: {
    heroTitle: "Un examen en ligne encadré, dans des conditions réelles.",
    heroSubtitle:
      "Vous choisissez le moment de votre épreuve, tandis que le chronomètre, le tirage aléatoire et la surveillance sont gérés côté serveur.",
    ctaUser: "Vérifier mon éligibilité",
    ctaGuest: "Commencer l'inscription",
    ctaCats: "Voir les catégories",
    asideQLabel: "Questions à l'examen",
    asideQVal: "20 (AM/A) · 26 (B/C/D)",
    asideTimeLabel: "Temps par question",
    asideTimeVal: "60 secondes · fixe",
    asideResLabel: "Résultat et corrections",
    asideResVal: "Affichés sur place",
    rulesTitle: "Règles de la salle d'examen",
    rulesSubtitle:
      "Une interface épurée sans distraction, appliquant strictement le minutage et l'ordre des questions.",
    rules: [
      {
        title: "60 secondes par question, sans retour en arrière",
        body: "Chaque question est minutée côté serveur. À la fin du compte à rebours, la session passe à la question suivante.",
      },
      {
        title: "Caméra active et contrôle d'intégrité",
        body: "La caméra reste allumée pendant toute la durée du test et tout changement d'onglet est horodaté.",
      },
      {
        title: "Tirage aléatoire et attestation QR",
        body: "Vous obtenez un tirage unique, une lecture audio optionnelle, votre score immédiat et l'attestation sous 3 jours.",
      },
    ],
    gatesTitle: "Les 3 conditions d'ouverture",
    gatesSubtitle: "L'accès à la salle d'examen s'ouvre automatiquement dès que ces 3 critères sont remplis.",
    gatesBtnUser: "Ouvrir le briefing d'examen",
    gatesBtnGuest: "Commencer ma formation",
    gates: [
      {
        title: "Identité validée (KYC)",
        detail: "Votre pièce d'identité et votre selfie ont été approuvés.",
      },
      {
        title: "Solde réglé à 100 %",
        detail: "Toutes les tranches de votre catégorie sont soldées.",
      },
      {
        title: "Évaluation globale réussie",
        detail: "Vous avez atteint le niveau requis lors des tests préparatoires.",
      },
    ],
  },
  en: {
    heroTitle: "Real exam conditions, supervised end to end.",
    heroSubtitle:
      "You pick when to enter the exam room, while timing, question selection and integrity checks run strictly server-side.",
    ctaUser: "Check eligibility",
    ctaGuest: "Start enrollment",
    ctaCats: "View category structure",
    asideQLabel: "Exam questions",
    asideQVal: "20 (AM/A) · 26 (B/C/D)",
    asideTimeLabel: "Time per question",
    asideTimeVal: "60 seconds · fixed",
    asideResLabel: "Score & explanations",
    asideResVal: "Shown immediately",
    rulesTitle: "Exam room rules",
    rulesSubtitle: "A distraction-free room enforcing official timing and question progression rules.",
    rules: [
      {
        title: "60 seconds per question, no going back",
        body: "Each question has a server-enforced timer and advances automatically when time expires.",
      },
      {
        title: "Active webcam & anti-cheat log",
        body: "Your camera stays active during the test and any tab exit or focus loss is timestamped.",
      },
      {
        title: "Randomized draw & instant score",
        body: "You receive a unique question set, optional audio, instant Pass/Fail score and QR PDF within 3 days.",
      },
    ],
    gatesTitle: "The 3 unlock requirements",
    gatesSubtitle: "Access unlocks automatically once your profile and readiness meet all three checks.",
    gatesBtnUser: "Open exam briefing",
    gatesBtnGuest: "Start learning",
    gates: [
      {
        title: "Verified identity (KYC)",
        detail: "Your ID document and selfie are approved for the current session.",
      },
      {
        title: "Fee paid in full",
        detail: "All installments for your selected category are completed.",
      },
      {
        title: "Global readiness passed",
        detail: "You reached the minimum readiness threshold for your category.",
      },
    ],
  },
  es: {
    heroTitle: "Condiciones reales de examen, supervisadas de principio a fin.",
    heroSubtitle:
      "Tú eliges cuándo entrar en la sala, mientras el cronómetro, la selección de preguntas y la integridad se controlan en el servidor.",
    ctaUser: "Comprobar elegibilidad",
    ctaGuest: "Empezar inscripción",
    ctaCats: "Ver categorías",
    asideQLabel: "Preguntas del examen",
    asideQVal: "20 (AM/A) · 26 (B/C/D)",
    asideTimeLabel: "Tiempo por pregunta",
    asideTimeVal: "60 segundos · fijo",
    asideResLabel: "Resultado y corrección",
    asideResVal: "Al instante",
    rulesTitle: "Normas de la sala de examen",
    rulesSubtitle: "Una interfaz limpia sin distracciones que aplica el tiempo y el orden oficiales.",
    rules: [
      {
        title: "60 segundos por pregunta, sin retroceso",
        body: "Cada pregunta cuenta con cronómetro en servidor y avanza automáticamente al agotarse el tiempo.",
      },
      {
        title: "Cámara activa y registro antifraude",
        body: "La cámara permanece encendida durante toda la prueba y cualquier cambio de pestaña queda registrado.",
      },
      {
        title: "Selección aleatoria y nota inmediata",
        body: "Recibes un conjunto único de preguntas, audio opcional, resultado al instante y certificado QR en máx. 3 días.",
      },
    ],
    gatesTitle: "Las 3 condiciones de apertura",
    gatesSubtitle: "El examen se desbloquea automáticamente al completar estos tres requisitos.",
    gatesBtnUser: "Abrir instrucciones del examen",
    gatesBtnGuest: "Empezar formación",
    gates: [
      {
        title: "Identidad verificada (KYC)",
        detail: "Tu documento de identidad y selfie están aprobados.",
      },
      {
        title: "Tarifa pagada al 100 %",
        detail: "Todas las cuotas de tu categoría están completadas.",
      },
      {
        title: "Evaluación global superada",
        detail: "Has alcanzado el nivel mínimo requerido para tu categoría.",
      },
    ],
  },
};

const RULE_ICONS = [ClockIcon, VideoCameraIcon, DocumentCheckIcon] as const;

export default async function PublicExamPage() {
  const [user, locale] = await Promise.all([getCurrentUser(), getServerLocale()]);
  const c = EXAM_COPY[locale];

  return (
    <>
      <PublicHeader loggedIn={Boolean(user)} />
      <main>
        <PageHero
          title={c.heroTitle}
          subtitle={c.heroSubtitle}
          image={{
            src: "/media/sens-giratoriu-timisoara.webp",
            alt: c.heroTitle,
            objectPosition: "object-[50%_55%]",
          }}
          actions={
            <>
              <Link href={user ? "/examen/briefing" : "/inscriere"} className={btnPrimary}>
                {user ? c.ctaUser : c.ctaGuest}
              </Link>
              <Link href="/categorii" className={btnGhostDark}>
                {c.ctaCats}
              </Link>
            </>
          }
          aside={
            <div className="rounded-2xl border border-white/20 bg-asphalt/90 p-5">
              <div className="space-y-3 divide-y divide-white/15 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/75">{c.asideQLabel}</span>
                  <span className="font-mono font-semibold text-white">{c.asideQVal}</span>
                </div>
                <div className="flex items-center justify-between gap-4 pt-3">
                  <span className="text-white/75">{c.asideTimeLabel}</span>
                  <span className="font-mono font-semibold text-signal-light">{c.asideTimeVal}</span>
                </div>
                <div className="flex items-center justify-between gap-4 pt-3">
                  <span className="text-white/75">{c.asideResLabel}</span>
                  <span className="font-mono font-semibold text-white">{c.asideResVal}</span>
                </div>
              </div>
            </div>
          }
        />

        {/* Dark proctoring console spotlight */}
        <section className="bg-ink py-16 text-white sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr]">
            <ExamMock />

            <div>
              <h2 className="font-cond text-3xl font-bold tracking-[-0.015em] text-white sm:text-4xl">
                {c.rulesTitle}
              </h2>
              <p className="mt-3 max-w-[54ch] text-base text-white/75">{c.rulesSubtitle}</p>

              <ul className="mt-8 divide-y divide-white/15 border-y border-white/15">
                {c.rules.map(({ title, body }, idx) => {
                  const Icon = RULE_ICONS[idx] ?? ClockIcon;
                  return (
                    <li key={title} className="flex items-start gap-4 py-5">
                      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/20 bg-[#10161f] text-signal-light">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-cond text-xl font-bold text-white">{title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-white/75">{body}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Unlock prerequisites */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:items-start">
            <div>
              <h2 className="font-cond text-3xl font-bold tracking-[-0.015em] text-asphalt sm:text-4xl">
                {c.gatesTitle}
              </h2>
              <p className="mt-3 text-base text-mute">{c.gatesSubtitle}</p>
              <div className="mt-6">
                <Link href={user ? "/examen/briefing" : "/inscriere"} className={btnPrimary}>
                  {user ? c.gatesBtnUser : c.gatesBtnGuest}
                </Link>
              </div>
            </div>

            <div className="divide-y divide-line rounded-2xl border border-line bg-white shadow-card">
              {c.gates.map((g, i) => (
                <div key={g.title} className="flex items-start gap-4 p-6">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-chalk font-mono text-sm font-bold text-asphalt">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-cond text-xl font-bold text-asphalt">{g.title}</h3>
                    <p className="mt-1 text-sm text-mute">{g.detail}</p>
                  </div>
                  <ShieldCheckIcon className="ml-auto h-5 w-5 shrink-0 text-ok" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
