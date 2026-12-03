"use client";
import { ReactNode } from "react";
import {
  SpeakerWaveIcon,
  CameraIcon,
  ShieldCheckIcon,
  CheckCircleIcon,
  CreditCardIcon,
  LockClosedIcon,
  DocumentCheckIcon,
  DevicePhoneMobileIcon,
  BuildingLibraryIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";
import { LogoMark } from "./logo";
import { useI18n } from "./i18n-provider";
import type { Locale } from "@/lib/i18n";

const MOCK_COPY: Record<
  Locale,
  {
    signup: {
      badge: string;
      title: string;
      sub: string;
      header: string;
      cat: string;
      resLabel: string;
      resVal: string;
      qLabel: string;
      qVal: string;
      payLabel: string;
      payVal: string;
      accLabel: string;
      accVal: string;
    };
    chapter: {
      tabs: [string, string, string];
      listen: string;
      question: string;
      alt: string;
      options: [string, string, string];
      exp: string;
    };
    adaptive: {
      badge: string;
      tag: string;
      headline: string;
      eyebrow: string;
      title: string;
      desc: string;
      topicLabel: string;
      topicVal: string;
      levelLabel: string;
      levelVal: string;
    };
    exam: {
      cam: string;
      qProgress: string;
      audio: string;
      question: string;
      options: [string, string, string];
      noBack: string;
      tabLog: string;
    };
    cert: {
      registry: string;
      title: string;
      serial: string;
      intro: string;
      bodyBefore: string;
      bodyCat: string;
      scoreLabel: string;
      resultLabel: string;
      resultVal: string;
      dateLabel: string;
      seal: string;
      autoPdf: string;
      disclaimer: string;
      scanQr: string;
    };
  }
> = {
  ro: {
    signup: {
      badge: "PASUL 1 · ÎNSCRIERE",
      title: "Program adaptat categoriei alese",
      sub: "15 categorii europene · RO & UE",
      header: "DOSAR CANDIDAT",
      cat: "Categoria B — Autoturisme",
      resLabel: "Rezidență",
      resVal: "România (UE)",
      qLabel: "Chestionar oficial",
      qVal: "26 întrebări · min. 22",
      payLabel: "Plată în",
      payVal: "RON sau EUR",
      accLabel: "Cont creat",
      accVal: "Instantaneu",
    },
    chapter: {
      tabs: ["Rezumat", "Curs", "Test de capitol"],
      listen: "Ascultă lecția",
      question: "Ce obligație îți impune acest indicator?",
      alt: "Indicatorul Cedează trecerea",
      options: [
        "Să oprești întotdeauna",
        "Să acorzi prioritate vehiculelor din intersecție",
        "Să circuli cu prioritate",
      ],
      exp: "Explicație: indicatorul cere să acorzi prioritate, nu neapărat să oprești dacă drumul este liber.",
    },
    adaptive: {
      badge: "CAPITOL RECOMANDAT",
      tag: "Viteză și condiții meteo",
      headline: "Carosabil umed + limitare temporară 40 km/h",
      eyebrow: "REPETIȚIE SPAȚIATĂ",
      title: "Întrebările se aleg după greșelile tale",
      desc: "Dacă ai ezitat la distanța de frânare pe ploaie sau la priorități în sensul giratoriu, motorul readuce situații similare până le stăpânești.",
      topicLabel: "Temă selectată",
      topicVal: "Aderență & polei",
      levelLabel: "Dificultate",
      levelVal: "Nivel 2 → 3",
    },
    exam: {
      cam: "Cameră activă",
      qProgress: "Întrebarea 07 / 26",
      audio: "Audio activ",
      question: "Cum procedezi la această intersecție?",
      options: [
        "Oprești complet și acorzi prioritate",
        "Continui deplasarea fără să oprești",
        "Claxonezi și pătrunzi în intersecție",
      ],
      noBack: "Fără întoarcere la întrebarea anterioară",
      tabLog: "Ieșirea din filă se jurnalizează",
    },
    cert: {
      registry: "REGISTRU DIGITAL · COD QR",
      title: "ATESTAT DE REUȘITĂ",
      serial: "SERIE VERIFICABILĂ",
      intro: "Se certifică faptul că",
      bodyBefore: "a parcurs pregătirea teoretică pe capitole și a promovat examenul online supravegheat pentru",
      bodyCat: "Categoria B — Autoturisme",
      scoreLabel: "Scor obținut",
      resultLabel: "Rezultat",
      resultVal: "ADMIS",
      dateLabel: "Data emiterii",
      seal: "VERIFICAT",
      autoPdf: "Emitere automată PDF · Semnătură digitală",
      disclaimer: "Document de pregătire PermiStart. Nu înlocuiește permisul de conducere oficial.",
      scanQr: "Scanează pentru verificare",
    },
  },
  fr: {
    signup: {
      badge: "ÉTAPE 1 · INSCRIPTION",
      title: "Programme adapté à votre catégorie",
      sub: "15 catégories européennes · A à D",
      header: "DOSSIER CANDIDAT",
      cat: "Catégorie B — Voiture",
      resLabel: "Zone",
      resVal: "Union européenne",
      qLabel: "Épreuve théorique",
      qVal: "26 questions · min. 22",
      payLabel: "Devise",
      payVal: "EUR ou RON",
      accLabel: "Accès ouvert",
      accVal: "Immédiat",
    },
    chapter: {
      tabs: ["Résumé", "Leçon", "Quiz du chapitre"],
      listen: "Écouter la leçon",
      question: "Quelle obligation impose ce panneau ?",
      alt: "Panneau Cédez le passage",
      options: [
        "S'arrêter systématiquement",
        "Céder le passage aux véhicules engagés",
        "Vous avez la priorité absolue",
      ],
      exp: "Explication : vous devez céder le passage, sans obligation de marquer l'arrêt si la voie est libre.",
    },
    adaptive: {
      badge: "CHAPITRE CIBLÉ",
      tag: "Vitesse et météo",
      headline: "Chaussée mouillée + limitation à 40 km/h",
      eyebrow: "RÉVISION ADAPTATIVE",
      title: "Des questions ciblées sur vos erreurs",
      desc: "Si vous hésitez sur les distances de freinage sous la pluie ou en rond-point, la plateforme vous propose des cas similaires jusqu'à maîtrise.",
      topicLabel: "Thème actif",
      topicVal: "Adhérence & freinage",
      levelLabel: "Progression",
      levelVal: "Niveau 2 → 3",
    },
    exam: {
      cam: "Caméra active",
      qProgress: "Question 07 / 26",
      audio: "Audio actif",
      question: "Comment réagissez-vous à cette intersection ?",
      options: [
        "Marquer l'arrêt complet et céder le passage",
        "Continuer sans ralentir ni s'arrêter",
        "Klaxonner avant de s'engager",
      ],
      noBack: "Aucun retour en arrière possible",
      tabLog: "Changement d'onglet enregistré",
    },
    cert: {
      registry: "REGISTRE NUMÉRIQUE · CODE QR",
      title: "ATTESTATION DE RÉUSSITE",
      serial: "NUMÉRO VÉRIFIABLE",
      intro: "Nous certifions que",
      bodyBefore: "a suivi la formation théorique par chapitres et réussi l'examen en ligne surveillé pour la",
      bodyCat: "Catégorie B — Voitures",
      scoreLabel: "Score obtenu",
      resultLabel: "Résultat",
      resultVal: "ADMIS",
      dateLabel: "Date d'émission",
      seal: "VÉRIFIÉ",
      autoPdf: "Émission PDF automatique · Signature numérique",
      disclaimer: "Document de formation PermiStart. Ne remplace pas un permis de conduire officiel.",
      scanQr: "Scanner pour vérifier",
    },
  },
  en: {
    signup: {
      badge: "STEP 1 · ENROLLMENT",
      title: "Curriculum matched to your category",
      sub: "15 European categories · A to D",
      header: "CANDIDATE FILE",
      cat: "Category B — Passenger Cars",
      resLabel: "Region",
      resVal: "European Union",
      qLabel: "Theory test",
      qVal: "26 questions · min. 22",
      payLabel: "Currency",
      payVal: "EUR or RON",
      accLabel: "Account setup",
      accVal: "Instant",
    },
    chapter: {
      tabs: ["Summary", "Lesson", "Chapter quiz"],
      listen: "Listen to lesson",
      question: "What does this road sign require you to do?",
      alt: "Give way road sign",
      options: [
        "Always come to a full stop",
        "Give way to traffic in the intersection",
        "Proceed with right of way",
      ],
      exp: "Explanation: you must give way, without needing to stop if the road is completely clear.",
    },
    adaptive: {
      badge: "RECOMMENDED CHAPTER",
      tag: "Speed & weather",
      headline: "Wet road + temporary 40 km/h limit",
      eyebrow: "ADAPTIVE PRACTICE",
      title: "Questions adapt to your mistakes",
      desc: "If you hesitate on wet braking distance or roundabout priority, the engine brings back similar scenarios until mastered.",
      topicLabel: "Focus topic",
      topicVal: "Grip & braking",
      levelLabel: "Difficulty",
      levelVal: "Level 2 → 3",
    },
    exam: {
      cam: "Camera active",
      qProgress: "Question 07 / 26",
      audio: "Audio on",
      question: "How should you proceed at this intersection?",
      options: [
        "Come to a full stop and give way",
        "Continue driving without stopping",
        "Sound the horn and enter the junction",
      ],
      noBack: "No going back to previous questions",
      tabLog: "Tab switches are logged",
    },
    cert: {
      registry: "DIGITAL REGISTRY · QR CODE",
      title: "COMPLETION CERTIFICATE",
      serial: "VERIFIABLE SERIAL",
      intro: "This certifies that",
      bodyBefore: "has completed chapter-based theory training and passed the supervised online exam for",
      bodyCat: "Category B — Passenger Cars",
      scoreLabel: "Score",
      resultLabel: "Result",
      resultVal: "PASSED",
      dateLabel: "Issue date",
      seal: "VERIFIED",
      autoPdf: "Automated PDF · Digital signature",
      disclaimer: "PermiStart training certificate. Does not replace an official government driving licence.",
      scanQr: "Scan to verify",
    },
  },
  es: {
    signup: {
      badge: "PASO 1 · INSCRIPCIÓN",
      title: "Programa adaptado a tu categoría",
      sub: "15 categorías europeas · A a D",
      header: "EXPEDIENTE",
      cat: "Categoría B — Turismos",
      resLabel: "Región",
      resVal: "Unión Europea",
      qLabel: "Examen teórico",
      qVal: "26 preguntas · mín. 22",
      payLabel: "Moneda",
      payVal: "EUR o RON",
      accLabel: "Acceso",
      accVal: "Inmediato",
    },
    chapter: {
      tabs: ["Resumen", "Lección", "Test del tema"],
      listen: "Escuchar lección",
      question: "¿Qué obligación impone esta señal?",
      alt: "Señal de ceda el paso",
      options: [
        "Detenerse siempre por completo",
        "Ceder el paso a los vehículos en la intersección",
        "Circular con prioridad absoluta",
      ],
      exp: "Explicación: debes ceder el paso, sin obligación de detenerte si la vía está libre.",
    },
    adaptive: {
      badge: "TEMA RECOMENDADO",
      tag: "Velocidad y clima",
      headline: "Calzada mojada + límite temporal 40 km/h",
      eyebrow: "REPASO ADAPTATIVO",
      title: "Preguntas según tus fallos",
      desc: "Si dudas en la distancia de frenado con lluvia o en glorietas, la plataforma refuerza esos casos hasta dominarlos.",
      topicLabel: "Tema activo",
      topicVal: "Adherencia y frenado",
      levelLabel: "Nivel",
      levelVal: "Nivel 2 → 3",
    },
    exam: {
      cam: "Cámara activa",
      qProgress: "Pregunta 07 / 26",
      audio: "Audio activo",
      question: "¿Cómo debes actuar en esta intersección?",
      options: [
        "Detenerte por completo y ceder el paso",
        "Seguir circulando sin parar",
        "Tocar el claxon y cruzar",
      ],
      noBack: "Sin regreso a preguntas anteriores",
      tabLog: "Se registra cualquier cambio de pestaña",
    },
    cert: {
      registry: "REGISTRO DIGITAL · CÓDIGO QR",
      title: "CERTIFICADO DE SUPERACIÓN",
      serial: "SERIE VERIFICABLE",
      intro: "Se certifica que",
      bodyBefore: "ha completado la formación teórica por capítulos y aprobado el examen online supervisado para",
      bodyCat: "Categoría B — Turismos",
      scoreLabel: "Puntuación",
      resultLabel: "Resultado",
      resultVal: "APROBADO",
      dateLabel: "Fecha de emisión",
      seal: "VERIFICADO",
      autoPdf: "Emisión PDF automática · Firma digital",
      disclaimer: "Documento formativo PermiStart. No sustituye al permiso de conducción oficial.",
      scanQr: "Escanea para verificar",
    },
  },
};

export function Frame({
  children,
  className = "",
}: {
  children: ReactNode;
  title?: string;
  hideHeader?: boolean;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-white text-asphalt shadow-lift ${className}`}>
      {children}
    </div>
  );
}

export function Bar({ value, color = "bg-signal" }: { value: number; color?: string }) {
  return (
    <div className="h-2 w-full rounded-full bg-line">
      <div className={`h-2 rounded-full ${color}`} style={{ width: `${value}%` }} />
    </div>
  );
}

export function SignSlot({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-lg border border-line bg-chalk ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
    </div>
  );
}

export function SignupStepMock() {
  const { locale } = useI18n();
  const c = MOCK_COPY[locale].signup;
  return (
    <Frame title="permistart.ro/inscriere">
      <div className="grid grid-cols-1 sm:grid-cols-[1.15fr_1fr]">
        <div className="relative min-h-[210px] overflow-hidden border-b border-line bg-asphalt sm:border-b-0 sm:border-r">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/e79-baile-felix.webp"
            alt={c.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-asphalt/90 via-asphalt/30 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 text-white">
            <span className="rounded bg-signal px-2 py-0.5 font-mono text-xs font-bold text-white">
              {c.badge}
            </span>
            <p className="mt-1.5 font-cond text-lg font-bold leading-snug">{c.title}</p>
            <p className="text-xs text-white/80">{c.sub}</p>
          </div>
        </div>
        <div className="p-4 text-xs">
          <p className="font-mono text-xs text-mute">{c.header}</p>
          <p className="mt-1 font-cond text-lg font-bold text-asphalt">{c.cat}</p>
          <dl className="mt-3 space-y-2 border-t border-line pt-3">
            <div className="flex justify-between">
              <dt className="text-mute">{c.resLabel}</dt>
              <dd className="font-mono font-semibold text-asphalt">{c.resVal}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mute">{c.qLabel}</dt>
              <dd className="font-mono font-semibold text-asphalt">{c.qVal}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mute">{c.payLabel}</dt>
              <dd className="font-mono font-semibold text-asphalt">{c.payVal}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-mute">{c.accLabel}</dt>
              <dd className="inline-flex items-center gap-1 font-semibold text-ok">
                <CheckCircleIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {c.accVal}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </Frame>
  );
}

export function KycStepMock() {
  return (
    <Frame title="permistart.ro/verificare-identitate">
      <div className="grid grid-cols-1 sm:grid-cols-[1.1fr_1fr]">
        <div className="relative min-h-[210px] overflow-hidden border-b border-line bg-asphalt sm:border-b-0 sm:border-r">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/otopeni-intrare.webp" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-asphalt/90 via-asphalt/35 to-transparent" />
          <div className="absolute left-3 top-3">
            <span className="inline-flex items-center gap-1 rounded bg-asphalt/85 px-2 py-0.5 font-mono text-xs text-signal-light">
              <ShieldCheckIcon className="h-3.5 w-3.5" aria-hidden="true" />
              AES-256 · GDPR
            </span>
          </div>
          <div className="absolute bottom-3 left-3 right-3 text-white">
            <p className="font-cond text-lg font-bold">KYC</p>
          </div>
        </div>
        <div className="p-4 text-xs">
          <div className="space-y-2">
            <div className="flex items-center justify-between border-b border-line pb-2">
              <span className="flex items-center gap-1.5 font-semibold text-asphalt">
                <DocumentCheckIcon className="h-4 w-4 text-sign" aria-hidden="true" />
                ID / Passport
              </span>
              <span className="font-mono text-ok">OK</span>
            </div>
            <div className="flex items-center justify-between border-b border-line pb-2">
              <span className="flex items-center gap-1.5 font-semibold text-asphalt">
                <CameraIcon className="h-4 w-4 text-sign" aria-hidden="true" />
                Selfie
              </span>
              <span className="font-mono text-ok">OK</span>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function PayMock() {
  const methods = [
    { label: "Visa / Mastercard", Icon: CreditCardIcon },
    { label: "Apple Pay", Icon: DevicePhoneMobileIcon },
    { label: "Google Pay", Icon: DevicePhoneMobileIcon },
    { label: "SEPA Instant", Icon: BuildingLibraryIcon },
    { label: "E-mail", Icon: EnvelopeIcon },
  ];
  return (
    <Frame>
      <div className="p-5 text-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-cond text-xl font-bold">Stripe Checkout</p>
            <p className="text-xs text-mute">RON / EUR · 1x / 2–3x</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded border border-line bg-chalk px-2.5 py-1 font-mono text-xs font-semibold text-asphalt">
            <CreditCardIcon className="h-4 w-4 text-sign" aria-hidden="true" />
            RON / EUR
          </span>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 border-y border-line py-3.5 text-xs sm:grid-cols-2">
          <div className="flex items-start gap-2">
            <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-ok" aria-hidden="true" />
            <div>
              <p className="font-semibold text-asphalt">100%</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <LockClosedIcon className="mt-0.5 h-4 w-4 shrink-0 text-sign" aria-hidden="true" />
            <div>
              <p className="font-semibold text-asphalt">2–3x</p>
            </div>
          </div>
        </div>
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          {methods.map(({ label, Icon }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded border border-line bg-chalk px-2.5 py-1 text-xs font-medium text-asphalt"
            >
              <Icon className="h-3.5 w-3.5 shrink-0 text-sign" aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function ChapterMock() {
  const { locale } = useI18n();
  const c = MOCK_COPY[locale].chapter;
  return (
    <Frame title="permistart.ro/capitole/prioritati">
      <div className="p-4 text-sm">
        <div className="mb-3 flex flex-wrap gap-2 text-xs">
          <span className="rounded bg-chalk px-2 py-1 text-mute">{c.tabs[0]}</span>
          <span className="rounded bg-chalk px-2 py-1 text-mute">{c.tabs[1]}</span>
          <span className="rounded bg-signal px-2 py-1 font-semibold text-white">{c.tabs[2]}</span>
          <span className="ml-auto rounded border border-line px-2 py-1 text-mute">{c.listen}</span>
        </div>
        <p className="mb-2 font-semibold">{c.question}</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[120px_1fr]">
          <SignSlot
            src="/media/cedeaza-helesteului.webp"
            alt={c.alt}
            className="aspect-[16/10] sm:aspect-square"
          />
          <div className="divide-y divide-line border-y border-line text-xs">
            {c.options.map((a, i) => (
              <div key={a} className={`px-2 py-2 ${i === 1 ? "bg-ok/10 font-semibold text-asphalt" : "text-mute"}`}>
                {a}
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 border-t border-line pt-2.5 text-xs text-mute">{c.exp}</p>
      </div>
    </Frame>
  );
}

export function AdaptiveMock() {
  const { locale } = useI18n();
  const c = MOCK_COPY[locale].adaptive;
  return (
    <Frame title="permistart.ro/evaluare-adaptiva">
      <div className="grid grid-cols-1 text-sm sm:grid-cols-[1.05fr_1fr]">
        <div className="relative min-h-[220px] overflow-hidden border-b border-line bg-asphalt sm:border-b-0 sm:border-r">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/bucuresti-ploaie.webp" alt={c.headline} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-asphalt/90 via-asphalt/25 to-transparent" />
          <div className="absolute left-3 top-3">
            <span className="rounded bg-signal px-2 py-0.5 font-mono text-xs font-bold text-white">
              {c.badge}
            </span>
          </div>
          <div className="absolute bottom-3 left-3 right-3 text-white">
            <p className="font-mono text-xs text-signal-light">{c.tag}</p>
            <p className="font-cond text-lg font-bold leading-snug">{c.headline}</p>
          </div>
        </div>
        <div className="p-4 text-xs">
          <p className="font-mono text-xs text-sign">{c.eyebrow}</p>
          <p className="mt-1 font-cond text-lg font-bold text-asphalt">{c.title}</p>
          <p className="mt-1.5 text-mute">{c.desc}</p>
          <div className="mt-3 space-y-1.5 border-t border-line pt-2.5">
            <div className="flex items-center justify-between">
              <span className="text-mute">{c.topicLabel}</span>
              <span className="font-mono font-semibold text-asphalt">{c.topicVal}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-mute">{c.levelLabel}</span>
              <span className="font-mono font-semibold text-asphalt">{c.levelVal}</span>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function ExamMock() {
  const { locale } = useI18n();
  const c = MOCK_COPY[locale].exam;
  return (
    <div className="overflow-hidden rounded-xl border border-white/15 bg-[#10161f] text-white shadow-[0_24px_60px_rgba(0,0,0,0.42)]">
      {/* Proctoring telemetry bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-asphalt px-5 py-3 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
          <span className="font-mono font-semibold text-white">{c.cam}</span>
          <span className="text-white/40">·</span>
          <span className="font-mono text-white/75">{c.qProgress}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded bg-white/10 px-2.5 py-1 font-mono text-xs text-white/90">
            <SpeakerWaveIcon className="h-3.5 w-3.5 text-signal-light" aria-hidden="true" />
            {c.audio}
          </span>
          <span className="rounded bg-signal px-2.5 py-0.5 font-mono text-sm font-bold tabular-nums text-white">
            00:18
          </span>
        </div>
      </div>

      {/* Per-question strict progress bar */}
      <div className="h-1 w-full bg-white/10">
        <div className="h-full w-[70%] bg-signal-light" />
      </div>

      {/* Question workspace */}
      <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-[155px_1fr]">
        <div className="overflow-hidden rounded border border-white/20 bg-asphalt">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/stop-panoramio.webp"
            alt="STOP"
            loading="lazy"
            className="aspect-[4/3] h-full w-full object-cover sm:aspect-square"
          />
        </div>
        <div className="space-y-3">
          <p className="font-cond text-xl font-bold leading-snug text-white">{c.question}</p>
          <div className="space-y-2 text-xs">
            {c.options.map((a, idx) => {
              const selected = idx === 0;
              return (
                <div
                  key={a}
                  className={`flex items-center gap-3 rounded border px-3 py-2.5 ${
                    selected
                      ? "border-signal-light bg-signal/25 font-semibold text-white"
                      : "border-white/15 bg-white/[0.03] text-white/75"
                  }`}
                >
                  <span
                    className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm font-mono text-xs font-bold ${
                      selected ? "bg-signal-light text-asphalt" : "bg-white/10 text-white/70"
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{a}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Anti-cheat footer strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 bg-asphalt/70 px-5 py-2.5 font-mono text-xs text-white/65">
        <span>{c.noBack}</span>
        <span className="text-signal-light">{c.tabLog}</span>
      </div>
    </div>
  );
}

export function CertMock() {
  const { locale } = useI18n();
  const c = MOCK_COPY[locale].cert;
  return (
    <div className="relative overflow-hidden rounded-xl border-2 border-asphalt bg-[#f8fafc] p-2.5 text-asphalt shadow-lift">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid select-none place-items-center -rotate-12 font-cond text-6xl font-bold tracking-[0.22em] text-asphalt/[0.04]"
      >
        SPECIMEN
      </span>

      <div className="relative rounded-lg border border-asphalt/20 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-lg border-b-2 border-signal bg-asphalt px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <LogoMark className="h-9 w-9 shrink-0" />
            <div>
              <p className="font-mono text-xs tracking-wider text-signal-light">{c.registry}</p>
              <p className="font-cond text-xl font-bold leading-none text-white">{c.title}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-mono text-xs text-white/70">{c.serial}</p>
            <p className="font-mono text-sm font-bold tracking-wider text-signal-light">DR-CC7W-J5F7</p>
          </div>
        </div>

        <div className="px-5 py-5 sm:px-6 sm:py-6">
          <p className="font-mono text-xs uppercase tracking-wider text-mute">{c.intro}</p>
          <p className="mt-1 font-cond text-3xl font-bold tracking-tight text-asphalt sm:text-4xl">Andrei Popescu</p>
          <p className="mt-1.5 max-w-[48ch] text-xs leading-relaxed text-asphalt/85 sm:text-sm">
            {c.bodyBefore} <strong className="font-semibold text-asphalt">{c.bodyCat}</strong>.
          </p>

          <dl className="mt-5 grid grid-cols-3 divide-x divide-line border-y border-line py-3 text-xs">
            <div className="pr-2 sm:pr-3">
              <dt className="text-mute">{c.scoreLabel}</dt>
              <dd className="mt-0.5 font-mono text-sm font-bold tabular-nums text-ok sm:text-base">24 / 26</dd>
            </div>
            <div className="px-2 sm:px-3">
              <dt className="text-mute">{c.resultLabel}</dt>
              <dd className="mt-0.5 font-mono text-xs font-bold text-asphalt sm:text-sm">{c.resultVal}</dd>
            </div>
            <div className="pl-2 sm:pl-3">
              <dt className="text-mute">{c.dateLabel}</dt>
              <dd className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-asphalt sm:text-sm">19.11.2026</dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <svg viewBox="0 0 72 72" className="h-16 w-16 shrink-0 text-sign" aria-hidden="true">
                <circle cx="36" cy="36" r="32" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" />
                <circle cx="36" cy="36" r="25" fill="none" stroke="currentColor" strokeWidth="1.25" />
                <text x="36" y="31" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor" fontFamily="monospace">
                  PERMISTART
                </text>
                <line x1="16" y1="36" x2="56" y2="36" stroke="currentColor" strokeWidth="1" />
                <text x="36" y="46" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="currentColor" fontFamily="monospace">
                  {c.seal}
                </text>
              </svg>
              <div className="space-y-1 text-xs">
                <p className="font-semibold text-asphalt">{c.autoPdf}</p>
                <p className="max-w-[30ch] text-mute">{c.disclaimer}</p>
              </div>
            </div>

            <div className="shrink-0 text-center">
              <div className="inline-block rounded border border-asphalt/30 bg-white p-1.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 35 35"
                  shapeRendering="crispEdges"
                  className="h-20 w-20"
                  role="img"
                  aria-label="QR DR-CC7W-J5F7"
                >
                  <path fill="#ffffff" d="M0 0h35v35H0z" />
                  <path
                    stroke="#0f172a"
                    d="M1 1.5h7m5 0h1m1 0h2m2 0h3m2 0h1m2 0h7M1 2.5h1m5 0h1m2 0h1m1 0h2m2 0h1m1 0h1m2 0h5m1 0h1m5 0h1M1 3.5h1m1 0h3m1 0h1m2 0h4m1 0h4m1 0h2m2 0h2m1 0h1m1 0h3m1 0h1M1 4.5h1m1 0h3m1 0h1m2 0h1m1 0h1m1 0h1m1 0h1m1 0h1m3 0h1m4 0h1m1 0h3m1 0h1M1 5.5h1m1 0h3m1 0h1m2 0h5m2 0h2m1 0h1m2 0h1m3 0h1m1 0h3m1 0h1M1 6.5h1m5 0h1m1 0h7m2 0h2m1 0h1m2 0h1m2 0h1m5 0h1M1 7.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M10 8.5h4m1 0h1m2 0h5m2 0h1M1 9.5h1m2 0h1m1 0h2m1 0h1m1 0h1m2 0h4m2 0h1m1 0h1m2 0h2m1 0h1M1 10.5h1m1 0h1m1 0h1m2 0h4m3 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h4m3 0h2M2 11.5h1m1 0h1m1 0h3m2 0h3m3 0h2m1 0h4m4 0h2m1 0h1m1 0h1M1 12.5h1m2 0h3m2 0h1m2 0h1m2 0h2m1 0h1m2 0h1m3 0h1m1 0h1m1 0h2m1 0h2M1 13.5h1m2 0h1m1 0h5m5 0h1m7 0h3m3 0h1m2 0h1M2 14.5h1m1 0h1m3 0h3m2 0h1m2 0h3m3 0h3m1 0h3m2 0h3M1 15.5h1m1 0h1m1 0h1m1 0h2m1 0h1m1 0h4m5 0h1m2 0h4m1 0h1m2 0h1M4 16.5h3m2 0h2m2 0h1m2 0h1m1 0h1m1 0h1m1 0h1m1 0h1m2 0h2m1 0h3M2 17.5h2m1 0h1m1 0h3m3 0h3m2 0h1m1 0h1m1 0h4m1 0h1m1 0h4M1 18.5h2m1 0h2m4 0h1m6 0h1m4 0h1m1 0h2m2 0h1m1 0h1m1 0h1M3 19.5h2m2 0h3m1 0h1m2 0h2m1 0h1m1 0h1m1 0h1m1 0h1m1 0h3m3 0h1m1 0h1M1 20.5h1m3 0h2m2 0h7m2 0h5m5 0h1m3 0h1M1 21.5h1m1 0h1m3 0h1m5 0h1m3 0h4m2 0h2m2 0h1m4 0h1M2 22.5h1m1 0h3m4 0h1m1 0h1m2 0h8m2 0h1m1 0h2m1 0h3M1 23.5h3m2 0h2m2 0h2m4 0h1m4 0h1m3 0h3m3 0h1m1 0h1M2 24.5h3m1 0h1m2 0h1m1 0h1m3 0h1m1 0h1m1 0h1m2 0h2m2 0h4m1 0h3M1 25.5h1m1 0h2m1 0h3m1 0h1m2 0h6m1 0h3m2 0h7m1 0h1M9 26.5h2m3 0h1m4 0h2m4 0h1m3 0h2m2 0h1M1 27.5h7m2 0h2m1 0h3m6 0h1m2 0h1m1 0h1m1 0h4M1 28.5h1m5 0h1m1 0h4m2 0h2m3 0h2m3 0h1m3 0h1m2 0h2M1 29.5h1m1 0h3m1 0h1m3 0h1m3 0h3m2 0h1m2 0h1m1 0h6m1 0h2M1 30.5h1m1 0h3m1 0h1m1 0h2m1 0h1m1 0h1m1 0h1m3 0h3m1 0h1m2 0h1m1 0h4M1 31.5h1m1 0h3m1 0h1m5 0h1m1 0h1m2 0h2m2 0h4m3 0h3m1 0h1M1 32.5h1m5 0h1m5 0h2m1 0h3m3 0h4m4 0h1M1 33.5h7m1 0h2m1 0h3m2 0h1m3 0h2m3 0h1m2 0h4"
                  />
                </svg>
              </div>
              <p className="mt-1 font-mono text-xs text-mute">{c.scanQr}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
