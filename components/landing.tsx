"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Car, Bike, Truck, Bus } from "lucide-react";
import {
  ChevronDownIcon,
  ArrowUpRightIcon,
  PlayIcon,
  PauseIcon,
  CheckIcon,
  CreditCardIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  ShieldCheckIcon,
  GlobeEuropeAfricaIcon,
  QrCodeIcon,
  ClockIcon,
  ChartBarIcon,
  VideoCameraIcon,
  DocumentCheckIcon,
} from "@heroicons/react/24/outline";
import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";
import { PaymentMethodBadges } from "./payment-badges";
import { ContactForm } from "./contact-form";
import { LEGAL_ENTITY } from "@/lib/config";
import {
  SignupStepMock,
  KycStepMock,
  PayMock,
  ChapterMock,
  AdaptiveMock,
  GlobalEvalMock,
  ExamMock,
  CertMock,
} from "./mockups";

import { Reveal, Pic, Parallax, DashLine, SplitWords, Magnetic, Tilt } from "./motion-kit";
import { EASE_OUT, CTA_HREF, btn, btnPrimary, btnGhostLight, card } from "@/lib/ui";
import { getTestimonials } from "@/lib/testimonials";
import type { Locale } from "@/lib/i18n";
import { useI18n } from "./i18n-provider";

const LANDING_EXTRA: Record<
  Locale,
  {
    marqueeAria: string;
    marquee: [string, string, string, string, string, string, string, string];
    trust: [string, string, string, string];
    aboutPhotoNote: string;
    aboutTitle: string;
    aboutSubtitle: string;
    aboutMore: string;
    aboutPrinciples: [string, string][];
    benefitsTitle: string;
    benefitsSubtitle: string;
    benefits: [string, string][];
    howTitle: string;
    howSubtitle: string;
    howCta: string;
    phases: { t: string; d: string; img: string; alt: string }[];
    journeyAria: string;
    signsTitle: string;
    signsSubtitleBefore: string;
    signsLink: string;
    signsSubtitleAfter: string;
    featuredSigns: [string, string, string, string];
    contactTitle: string;
    contactSubtitle: string;
    contactRows: [string, string, string];
  }
> = {
  ro: {
    marqueeAria: "Indicatoare reale din România",
    marquee: [
      "Oprire (STOP)",
      "Cedează trecerea",
      "Oprirea interzisă",
      "Sens giratoriu",
      "Atenție, copii",
      "Lucrări temporare",
      "Direcții pe drum",
      "Marcaje rutiere",
    ],
    trust: [
      "Plată securizată prin Stripe",
      "Date personale conform GDPR",
      "Servere în Uniunea Europeană",
      "Atestat cu cod QR verificabil",
    ],
    aboutPhotoNote: "Toate fotografiile din cursuri sunt reale, făcute pe drumurile din România.",
    aboutTitle: "Făcut pentru cei care vor să înțeleagă regulile, nu doar să le memoreze.",
    aboutSubtitle:
      "PermiStart este o platformă de pregătire teoretică și evaluare supravegheată pentru legislația rutieră din România. Lecțiile pornesc de la Codul rutier (OUG 195/2002 și HG 1391/2006) și de la situații reale de pe drum, nu din desene generice.",
    aboutMore: "Despre PermiStart, pe larg",
    aboutPrinciples: [
      ["Fără costuri ascunse", "O singură taxă pe categorie, plătită integral sau în tranșe. O vezi înainte de plată."],
      ["Pregătire reală", "Evaluarea adaptivă revine la ce ai greșit, iar examenul se deblochează doar după evaluarea globală."],
      ["Onestitate juridică", "Atestatul PermiStart confirmă pregătirea pe platformă. Nu este permis de conducere și nu înlocuiește examenul oficial."],
      ["Date protejate", "Actele de identitate sunt stocate criptat și șterse automat după 30 de zile."],
    ],
    benefitsTitle: "De ce PermiStart",
    benefitsSubtitle: "Tot ce ai nevoie ca să ajungi pregătit la examen, fără drumuri, fără cozi și fără abonament.",
    benefits: [
      ["În ritmul tău", "Înveți și dai testul când vrei, de acasă, de pe telefon sau calculator."],
      ["Evaluare adaptivă", "Întrebările revin exact pe temele la care greșești, nu la întâmplare."],
      ["Examen supravegheat", "Cameră activă, cronometru pe întrebare și raport complet la final."],
      ["Atestat verificabil", "Serie unică și cod QR, pe care oricine le poate verifica public."],
    ],
    howTitle: "Cum funcționează, în trei etape.",
    howSubtitle:
      "Un singur traseu, de la înscriere până la atestat. Fiecare etapă se deblochează pe rând, ca să ajungi la examen cu adevărat pregătit.",
    howCta: "Vezi etapele în detaliu",
    phases: [
      {
        t: "Alegi categoria și te înscrii",
        d: "Spui ce categorie vrei, îți confirmi identitatea în siguranță și achiți taxa, integral sau în tranșe. Cursurile se deschid de la prima plată.",
        img: "/media/chisineu-cris.webp",
        alt: "Panou rutier de presemnalizare a direcțiilor spre Oradea și Arad",
      },
      {
        t: "Înveți și te evaluezi",
        d: "Capitole cu text, fotografii reale și audio, urmate de un test. Evaluarea adaptivă revine la ce ai greșit, iar evaluarea globală îți spune sincer dacă ești pregătit.",
        img: "/media/copii-fagaras.webp",
        alt: "Indicatorul de avertizare Copii în Făgăraș",
      },
      {
        t: "Dai testul și primești atestatul",
        d: "Când taxa este achitată integral și evaluarea e trecută, deschizi sala de examen. Rezultatul apare imediat, iar atestatul ajunge pe e-mail în maximum 3 zile.",
        img: "/media/drum-dn7a.webp",
        alt: "Drumul DN7A de-a lungul unei văi împădurite din județul Vâlcea",
      },
    ],
    journeyAria: "Etapele platformei",
    signsTitle: "Indicatoare reale, nu desene",
    signsSubtitleBefore: "Lecțiile și întrebările folosesc fotografii reale ale indicatoarelor din România și situații de drum.",
    signsLink: "Sursa și licența fiecărei imagini",
    signsSubtitleAfter: "sunt publice.",
    featuredSigns: [
      "Oprire (STOP) · Axente Sever",
      "Oprirea interzisă · Bistrița",
      "Sens giratoriu · Timișoara",
      "Lucrări temporare · Transfăgărășan",
    ],
    contactTitle: "Ai o întrebare? Scrie-ne direct.",
    contactSubtitle:
      "Echipa PermiStart răspunde direct pentru întrebări legate de categorii, plata în tranșe, verificarea identității (KYC) sau atestatul QR.",
    contactRows: ["E-mail suport", "Telefon", "Sediu"],
  },
  fr: {
    marqueeAria: "Panneaux routiers réels en Roumanie",
    marquee: [
      "Arrêt obligatoire (STOP)",
      "Cédez le passage",
      "Arrêt interdit",
      "Rond-point",
      "Attention, enfants",
      "Travaux temporaires",
      "Directions sur route",
      "Marquages au sol",
    ],
    trust: [
      "Paiement sécurisé via Stripe",
      "Données protégées selon le RGPD",
      "Serveurs dans l'Union européenne",
      "Attestation avec code QR vérifiable",
    ],
    aboutPhotoNote: "Toutes les photos des cours sont réelles, prises sur les routes de Roumanie.",
    aboutTitle: "Conçu pour comprendre les règles, pas seulement mémoriser des QCM.",
    aboutSubtitle:
      "PermiStart est une plateforme de formation théorique et d'évaluation surveillée basée sur le Code de la route roumain (OUG 195/2002 et HG 1391/2006) et sur des situations réelles filmées ou photographiées sur route.",
    aboutMore: "Découvrir PermiStart en détail",
    aboutPrinciples: [
      ["Sans frais cachés", "Un tarif unique par catégorie, réglé en une fois ou en tranches, affiché avant tout paiement."],
      ["Formation réelle", "L'évaluation adaptative revient sur vos erreurs et l'examen se débloque après validation globale."],
      ["Transparence juridique", "L'attestation PermiStart confirme votre réussite sur la plateforme. Ce n'est pas un permis officiel."],
      ["Données protégées", "Les justificatifs d'identité sont chiffrés et supprimés automatiquement au bout de 30 jours."],
    ],
    benefitsTitle: "Pourquoi choisir PermiStart",
    benefitsSubtitle: "Tout ce qu'il faut pour arriver prêt à l'examen, depuis chez vous et sans abonnement.",
    benefits: [
      ["À votre rythme", "Étudiez et passez le test quand vous voulez, sur téléphone ou ordinateur."],
      ["Évaluation adaptative", "Les questions ciblent précisément vos points faibles, jamais au hasard."],
      ["Examen surveillé", "Caméra active, chronomètre par question et bilan détaillé à la fin."],
      ["Attestation vérifiable", "Numéro de série unique et code QR vérifiable publiquement en ligne."],
    ],
    howTitle: "Comment ça marche, en trois étapes.",
    howSubtitle: "Un parcours clair de l'inscription jusqu'à l'attestation. Chaque étape vous prépare concrètement à l'examen.",
    howCta: "Voir les étapes en détail",
    phases: [
      {
        t: "Choisissez la catégorie et inscrivez-vous",
        d: "Sélectionnez votre catégorie, confirmez votre identité et réglez la taxe en une fois ou en tranches. Les cours s'ouvrent dès le premier versement.",
        img: "/media/chisineu-cris.webp",
        alt: "Panneau directionnel réel sur route nationale",
      },
      {
        t: "Apprenez et évaluez votre niveau",
        d: "Chapitres illustrés avec photos réelles et lecture audio, suivis d'un test adaptatif qui vous indique si vous êtes prêt.",
        img: "/media/copii-fagaras.webp",
        alt: "Panneau de signalisation réel en zone scolaire",
      },
      {
        t: "Passez l'examen et recevez l'attestation",
        d: "Une fois le solde réglé et l'évaluation réussie, ouvrez la salle d'examen. Résultat immédiat et attestation QR sous 3 jours.",
        img: "/media/drum-dn7a.webp",
        alt: "Route nationale DN7A en Roumanie",
      },
    ],
    journeyAria: "Étapes de la plateforme",
    signsTitle: "Des panneaux réels, pas des dessins génériques",
    signsSubtitleBefore: "Les leçons et questions utilisent de vraies photographies de panneaux et d'intersections réelles.",
    signsLink: "La source et la licence de chaque image",
    signsSubtitleAfter: "sont publiques.",
    featuredSigns: [
      "STOP · Axente Sever",
      "Arrêt interdit · Bistrița",
      "Rond-point · Timișoara",
      "Travaux temporaires · Transfăgărășan",
    ],
    contactTitle: "Une question ? Écrivez-nous directement.",
    contactSubtitle:
      "L'équipe PermiStart répond directement pour toute question sur les catégories, le paiement en tranches, le KYC ou l'attestation QR.",
    contactRows: ["E-mail support", "Téléphone", "Adresse"],
  },
  en: {
    marqueeAria: "Real Romanian road signs",
    marquee: [
      "Stop (STOP)",
      "Give way",
      "No stopping",
      "Roundabout",
      "Watch for children",
      "Road works ahead",
      "Direction signs",
      "Road markings",
    ],
    trust: [
      "Secure payment via Stripe",
      "Personal data GDPR compliant",
      "Servers hosted in the EU",
      "QR-verifiable certificate",
    ],
    aboutPhotoNote: "All course photographs are real shots captured on Romanian roads.",
    aboutTitle: "Built to understand traffic rules, not just memorize quizzes.",
    aboutSubtitle:
      "PermiStart combines structured Romanian Highway Code lessons (OUG 195/2002 & HG 1391/2006) with real-road photography and proctored theory testing.",
    aboutMore: "Read more about PermiStart",
    aboutPrinciples: [
      ["No hidden fees", "One clear fee per category, paid in full or in installments — visible before checkout."],
      ["Real mastery", "Adaptive testing drills your weak spots, and the exam unlocks only after passing global readiness."],
      ["Legal honesty", "The PermiStart certificate proves completion on our platform; it is not a driver's license."],
      ["Protected data", "ID documents are encrypted and automatically purged within 30 days."],
    ],
    benefitsTitle: "Why PermiStart",
    benefitsSubtitle: "Everything required to prepare for your theory test from home — no queues, no subscriptions.",
    benefits: [
      ["At your own pace", "Study and test whenever suits you on mobile or desktop."],
      ["Adaptive training", "Questions focus specifically on your weak chapters, never random noise."],
      ["Proctored exam", "Active webcam, per-question timer, and full legal answer review."],
      ["QR certificate", "Unique serial number and QR code anyone can verify publicly."],
    ],
    howTitle: "How it works, in three steps.",
    howSubtitle: "One guided path from enrollment to your certificate. Each stage prepares you step by step.",
    howCta: "See every step in detail",
    phases: [
      {
        t: "Pick your category and enroll",
        d: "Choose your driving category, verify your identity safely, and pay in full or installments. Chapters open after the first payment.",
        img: "/media/chisineu-cris.webp",
        alt: "Real highway directional sign in Romania",
      },
      {
        t: "Study and test your readiness",
        d: "Chapters with clear text, real road photos, and audio narration, followed by adaptive evaluation that pinpoints weak topics.",
        img: "/media/copii-fagaras.webp",
        alt: "Real children crossing warning sign",
      },
      {
        t: "Take the exam and get your certificate",
        d: "Once paid in full and readiness is passed, enter the exam room anytime. Instant score and QR PDF within 3 days.",
        img: "/media/drum-dn7a.webp",
        alt: "Scenic mountain road DN7A in Romania",
      },
    ],
    journeyAria: "Platform stages",
    signsTitle: "Real road signs, never generic drawings",
    signsSubtitleBefore: "Lessons and quizzes feature authentic photographs of road signs and real intersections.",
    signsLink: "Image credits and licenses",
    signsSubtitleAfter: "are publicly listed.",
    featuredSigns: [
      "STOP · Axente Sever",
      "No stopping · Bistrița",
      "Roundabout · Timișoara",
      "Road works · Transfăgărășan",
    ],
    contactTitle: "Have a question? Write to us directly.",
    contactSubtitle:
      "The PermiStart team answers inquiries about categories, installment plans, KYC verification, or QR certificates.",
    contactRows: ["Support email", "Phone", "Office"],
  },
  es: {
    marqueeAria: "Señales de tráfico reales de Rumanía",
    marquee: [
      "Detención obligatoria (STOP)",
      "Ceda el paso",
      "Prohibido detenerse",
      "Glorieta",
      "Peligro, niños",
      "Obras temporales",
      "Señales de dirección",
      "Marcas viales",
    ],
    trust: [
      "Pago seguro con Stripe",
      "Datos personales según RGPD",
      "Servidores en la Unión Europea",
      "Certificado con código QR verificable",
    ],
    aboutPhotoNote: "Todas las fotografías de los cursos son reales, tomadas en carreteras de Rumanía.",
    aboutTitle: "Creado para comprender las normas, no solo memorizar tests.",
    aboutSubtitle:
      "PermiStart combina lecciones estructuradas del Código de Circulación (OUG 195/2002 y HG 1391/2006) con fotografías reales y evaluación teórica supervisada.",
    aboutMore: "Más sobre PermiStart",
    aboutPrinciples: [
      ["Sin costes ocultos", "Una tarifa única por categoría, pagada al contado o en cuotas antes de empezar."],
      ["Preparación real", "La evaluación adaptativa insiste en tus fallos y el examen se abre al superar la prueba global."],
      ["Transparencia legal", "El certificado PermiStart acredita tu resultado en la plataforma; no sustituye al carné oficial."],
      ["Datos protegidos", "Los documentos de identidad se cifran y se eliminan automáticamente a los 30 días."],
    ],
    benefitsTitle: "Por qué PermiStart",
    benefitsSubtitle: "Todo lo que necesitas para llegar preparado al examen desde casa, sin colas ni suscripciones.",
    benefits: [
      ["A tu ritmo", "Estudia y practica cuando quieras desde tu móvil u ordenador."],
      ["Evaluación adaptativa", "Las preguntas insisten en tus puntos débiles, no al azar."],
      ["Examen supervisado", "Cámara activa, temporizador por pregunta e informe legal detallado."],
      ["Certificado verificable", "Número único y código QR que cualquiera puede comprobar online."],
    ],
    howTitle: "Cómo funciona, en tres etapas.",
    howSubtitle: "Un recorrido guiado desde la inscripción hasta tu certificado. Cada paso te prepara con seguridad.",
    howCta: "Ver las etapas en detalle",
    phases: [
      {
        t: "Elige tu categoría e inscríbete",
        d: "Selecciona la categoría, verifica tu identidad de forma segura y paga al contado o en cuotas. Los capítulos se abren al instante.",
        img: "/media/chisineu-cris.webp",
        alt: "Señal real de direcciones en carretera",
      },
      {
        t: "Estudia y evalúa tu nivel",
        d: "Capítulos ilustrados con fotos reales y audio, seguidos de tests adaptativos que muestran si ya estás listo.",
        img: "/media/copii-fagaras.webp",
        alt: "Señal real de peligro niños en calzada",
      },
      {
        t: "Haz el examen y recibe tu certificado",
        d: "Al completar el pago y la evaluación global, entra en la sala de examen cuando quieras. Resultado inmediato y PDF QR en 3 días.",
        img: "/media/drum-dn7a.webp",
        alt: "Carretera nacional DN7A en Rumanía",
      },
    ],
    journeyAria: "Etapas de la plataforma",
    signsTitle: "Señales reales, no dibujos genéricos",
    signsSubtitleBefore: "Las lecciones y preguntas muestran fotografías auténticas de señales e intersecciones reales.",
    signsLink: "Fuente y licencia de cada imagen",
    signsSubtitleAfter: "son públicas.",
    featuredSigns: [
      "STOP · Axente Sever",
      "Prohibido detenerse · Bistrița",
      "Glorieta · Timișoara",
      "Obras temporales · Transfăgărășan",
    ],
    contactTitle: "¿Tienes dudas? Escríbenos directamente.",
    contactSubtitle:
      "El equipo de PermiStart responde sobre categorías, pago en cuotas, verificación KYC o certificados QR.",
    contactRows: ["Correo de soporte", "Teléfono", "Sede"],
  },
};

/* ---------- hero ---------- */

export function Hero() {
  const { t, locale } = useI18n();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const a = (d: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay: d, ease: EASE_OUT },
        };

  return (
    <section ref={ref} className="relative isolate flex min-h-[92svh] items-center overflow-hidden bg-asphalt text-white">
      {/* Photo plein cadre : couvre tout le hero, le texte est posé dessus. */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 -z-10"
      >
        <Pic src="/media/autostrada-sibiu.webp" alt="" eager className="object-[50%_60%]" />
      </motion.div>
      {/* Voile sombre léger pour garder le texte lisible, la photo reste bien visible. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-asphalt/45" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-asphalt/85 via-asphalt/10 to-asphalt/40"
      />

      <motion.div
        style={reduce ? undefined : { y: textY }}
        className="mx-auto w-full max-w-6xl px-5 pb-16 pt-28 sm:pb-24"
      >
        <h1 className="max-w-[22ch] font-cond text-4xl font-bold leading-[1.06] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
          <SplitWords key={locale} text={t.hero.title} />
        </h1>
        <motion.p {...a(0.18)} className="mt-4 max-w-[54ch] text-base text-white/90 sm:text-lg">
          {t.hero.subtitle}
        </motion.p>
      </motion.div>
    </section>
  );
}

/* ---------- marquee of real signs ---------- */

const MARQUEE_IMAGES = [
  "/media/stop-axente-sever.webp",
  "/media/cedeaza-popa-tatu.webp",
  "/media/oprire-interzisa-bistrita.webp",
  "/media/sens-giratoriu-timisoara.webp",
  "/media/copii-fagaras.webp",
  "/media/lucrari-transfagarasan.webp",
  "/media/chisineu-cris.webp",
  "/media/marcaje-apold.webp",
] as const;

export function SignsMarquee() {
  const { locale } = useI18n();
  const x = LANDING_EXTRA[locale];
  const base = MARQUEE_IMAGES.map((src, idx) => [src, x.marquee[idx] ?? ""] as const);
  const items = [...base, ...base];
  return (
    <section aria-label={x.marqueeAria} className="overflow-hidden bg-asphalt py-6">
      <div className="marquee flex w-max">
        {items.map(([src, label], i) => (
          <figure
            key={`${src}-${i}`}
            aria-hidden={i >= base.length}
            className="relative mr-4 h-28 w-44 shrink-0 overflow-hidden rounded"
          >
            <Pic src={src} alt={i < base.length ? label : ""} />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-asphalt/85 to-transparent p-2 text-xs font-semibold text-chalk">
              {label}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- trust ---------- */

export function Trust() {
  const { locale } = useI18n();
  const x = LANDING_EXTRA[locale];
  const icons = [CreditCardIcon, ShieldCheckIcon, GlobeEuropeAfricaIcon, QrCodeIcon];
  const items = x.trust.map((label, idx) => ({ Icon: icons[idx], label }));
  return (
    <div className="border-b border-line bg-white">
      <ul className="mx-auto grid max-w-6xl gap-5 px-5 py-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ Icon, label }, i) => (
          <Reveal key={label} delay={i * 0.06}>
            <li className="flex items-center gap-3 text-asphalt">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded bg-signal/20 text-asphalt">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              {label}
            </li>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

/* ---------- about ---------- */

const ABOUT_IMAGE = {
  src: "/media/calea-victoriei.webp",
  alt: "Trafic urban și indicator de trecere pentru pietoni pe Calea Victoriei din București",
};

export function About() {
  const { locale } = useI18n();
  const x = LANDING_EXTRA[locale];
  return (
    <section id="despre-noi" className="bg-chalk py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <Parallax
            src={ABOUT_IMAGE.src}
            alt={ABOUT_IMAGE.alt}
            className="aspect-[4/5] rounded shadow-lift"
          >
            <div className="absolute bottom-4 left-4 right-4 rounded bg-white p-4 text-sm text-asphalt shadow-card sm:right-auto sm:max-w-[16rem]">
              {x.aboutPhotoNote}
            </div>
          </Parallax>
        </Reveal>
        <div>
          <Reveal>
            <h2 className="font-cond text-4xl font-bold leading-[1.05] tracking-[-0.015em] md:text-5xl">
              {x.aboutTitle}
            </h2>
            <p className="mt-5 max-w-[60ch] text-lg text-mute">
              {x.aboutSubtitle}
            </p>
          </Reveal>
          <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {x.aboutPrinciples.map(([title, desc], i) => (
              <Reveal key={title} delay={i * 0.07}>
                <div className="border-l-2 border-signal pl-4">
                  <dt className="font-semibold text-asphalt">{title}</dt>
                  <dd className="mt-1 text-sm text-mute">{desc}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
          <Reveal delay={0.2}>
            <Link
              href="/despre-noi"
              className="mt-8 inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
            >
              {x.aboutMore}
              <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- benefits ---------- */

export function Benefits() {
  const { locale } = useI18n();
  const x = LANDING_EXTRA[locale];
  const icons = [ClockIcon, ChartBarIcon, VideoCameraIcon, DocumentCheckIcon];
  const items = x.benefits.map(([title, desc], idx) => ({ Icon: icons[idx], t: title, d: desc }));
  return (
    <section id="avantaje" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 className="font-cond text-4xl font-bold tracking-[-0.015em] md:text-5xl">{x.benefitsTitle}</h2>
          <p className="mt-3 max-w-[58ch] text-lg text-mute">
            {x.benefitsSubtitle}
          </p>
        </Reveal>
        <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ Icon, t: title, d }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.07} className="group">
                <span className="grid h-16 w-16 place-items-center rounded border border-line bg-chalk transition-all duration-300 group-hover:-translate-y-1 group-hover:border-signal group-hover:bg-signal/20 group-hover:shadow-card">
                  <Icon className="h-8 w-8 text-asphalt" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-cond text-2xl font-bold">{title}</h3>
                <p className="mt-2 text-mute">{d}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- service value clarity (who & why PermiStart, not random QCM) ---------- */

export function ServiceForWho() {
  const { t } = useI18n();
  const s = t.serviceForWho;

  return (
    <section className="border-b border-line bg-white py-20 text-asphalt">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-end">
            <h2 className="max-w-[24ch] font-cond text-3xl font-bold leading-[1.06] tracking-[-0.015em] text-asphalt sm:text-4xl md:text-5xl">
              {s.title}
            </h2>
            <p className="max-w-[54ch] text-base leading-relaxed text-mute sm:text-lg">
              {s.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid divide-y divide-line overflow-hidden rounded-xl border border-line bg-chalk md:grid-cols-3 md:divide-x md:divide-y-0">
          {s.cards.map((item, idx) => (
            <Reveal key={item.tag} delay={idx * 0.05} className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="font-mono text-xs font-semibold text-sign">{item.tag}</p>
                <h3 className="mt-2 font-cond text-2xl font-bold leading-snug text-asphalt">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute sm:text-base">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- categories (all 15 EU categories without prices; prices live on /categorii) ---------- */

const CATEGORY_META = [
  { href: "/categorii/am", Icon: Bike },
  { href: "/categorii/a", Icon: Bike },
  { href: "/categorii/b", Icon: Car },
  { href: "/categorii/c", Icon: Truck },
  { href: "/categorii/d", Icon: Bus },
];

export function Categories() {
  const { t } = useI18n();
  const c = t.homeCategories;
  return (
    <section id="categorii" className="bg-chalk py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        <div>
          <Reveal>
            <h2 className="font-cond text-4xl font-bold leading-[1.05] tracking-[-0.015em] md:text-5xl">
              {c.title}
            </h2>
            <p className="mt-4 max-w-[52ch] text-lg text-mute">
              {c.subtitle}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <Parallax
              src="/media/hero-permisstart.webp"
              alt="Punct rutier cu autoturisme, vehicule grele și indicatoare de circulație din România"
              className="mt-8 aspect-[4/3] rounded shadow-lift"
            />
          </Reveal>
          <Reveal delay={0.12}>
            <Link href="/categorii" className={`${btnPrimary} mt-8`}>
              {c.cta}
            </Link>
          </Reveal>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {c.groups.map(({ codes, t: label }, i) => {
            const meta = CATEGORY_META[i] ?? CATEGORY_META[0];
            const Icon = meta.Icon;
            return (
              <li key={codes}>
                <Reveal delay={i * 0.05}>
                  <Link
                    href={meta.href}
                    className="group flex items-center gap-4 px-2 py-5 transition-colors hover:bg-white sm:px-4"
                  >
                    <span className="w-40 shrink-0 font-cond text-xl font-bold leading-tight text-asphalt sm:w-48 sm:text-2xl">
                      {codes}
                    </span>
                    <span className="flex-1 text-sm text-mute group-hover:text-asphalt sm:text-base">{label}</span>
                    <Icon className="hidden h-6 w-6 shrink-0 text-asphalt/50 sm:block" aria-hidden="true" />
                    <ArrowUpRightIcon
                      className="h-5 w-5 shrink-0 text-sign transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- how it works (3 phases) ---------- */

export function HowItWorks() {
  const { locale } = useI18n();
  const x = LANDING_EXTRA[locale];
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section id="cum-functioneaza" className="bg-asphalt py-24 text-chalk">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <h2 className="font-cond text-4xl font-bold leading-[1.05] tracking-[-0.015em] md:text-5xl">
              {x.howTitle}
            </h2>
            <p className="mt-5 max-w-[44ch] text-lg text-chalk/75">
              {x.howSubtitle}
            </p>
            <a href="#parcurs" className={`${btnPrimary} mt-8`}>
              {x.howCta}
            </a>
          </Reveal>
        </div>

        <ol ref={ref} className="relative space-y-16 pl-14 sm:pl-16">
          <span aria-hidden="true" className="absolute bottom-2 left-[19px] top-2 w-0.5 bg-chalk/15 sm:left-[23px]" />
          <motion.span
            aria-hidden="true"
            style={reduce ? { scaleY: 1 } : { scaleY }}
            className="absolute bottom-2 left-[19px] top-2 w-0.5 origin-top bg-signal sm:left-[23px]"
          />
          {x.phases.map((p, i) => (
            <li key={p.t} className="relative">
              <span className="absolute -left-14 top-0 grid h-10 w-10 place-items-center rounded bg-signal font-cond text-xl font-bold text-asphalt sm:-left-16 sm:h-12 sm:w-12 sm:text-2xl">
                {i + 1}
              </span>
              <Reveal>
                <h3 className="font-cond text-3xl font-bold sm:text-4xl">{p.t}</h3>
                <p className="mt-3 max-w-[56ch] text-chalk/75">{p.d}</p>
                <Parallax src={p.img} alt={p.alt} className="mt-6 aspect-[16/9] rounded shadow-lift" />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- condensed 4-stage product journey ---------- */

const STEP_META = [
  { ctaHref: "/inscriere", v: <SignupStepMock /> },
  { ctaHref: "/cursuri", v: <ChapterMock /> },
  { ctaHref: "/cum-functioneaza", v: <AdaptiveMock /> },
  { ctaHref: "/examen", v: <ExamMock /> },
];

export function Journey() {
  const { t, locale } = useI18n();
  const j = t.journey;
  const x = LANDING_EXTRA[locale];
  const steps = j.steps.map((s, idx) => ({ ...s, ...(STEP_META[idx] ?? STEP_META[0]) }));
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !auto) return;
    const id = window.setInterval(() => setI((prev) => (prev + 1) % steps.length), 6000);
    return () => window.clearInterval(id);
  }, [auto, reduce, steps.length]);

  const selectStep = (index: number) => {
    setI(index);
    setAuto(false);
  };

  return (
    <section id="parcurs" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-cond text-4xl font-bold tracking-[-0.015em] text-asphalt md:text-5xl">
              {j.title}
            </h2>
            <p className="mt-2 text-base text-mute">
              <Link
                href="/cum-functioneaza"
                className="inline-flex min-h-[36px] items-center gap-1 font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
              >
                <span>{j.guideLink}</span>
                <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </div>
          {!reduce && (
            <button
              type="button"
              onClick={() => setAuto((v) => !v)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-line bg-chalk px-3.5 text-sm font-medium text-mute transition-colors hover:border-asphalt hover:text-asphalt"
            >
              {auto ? <PauseIcon className="h-4 w-4" aria-hidden="true" /> : <PlayIcon className="h-4 w-4" aria-hidden="true" />}
              <span hidden={!auto}>{j.autoPlay}</span>
              <span hidden={auto}>{j.chooseStep}</span>
            </button>
          )}
        </div>

        {/* Horizontal 4-step tab bar (2x2 on mobile, 4-col on desktop) */}
        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4" role="tablist" aria-label={x.journeyAria}>
          {steps.map((s, k) => {
            const active = i === k;
            return (
              <button
                key={s.short}
                id={`journey-tab-${k}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`journey-panel-${k}`}
                onClick={() => selectStep(k)}
                className={`flex min-h-[52px] items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors sm:min-h-[56px] sm:gap-3 sm:px-4 sm:py-3 ${
                  active
                    ? "border-asphalt bg-asphalt text-white"
                    : "border-line bg-chalk text-asphalt hover:border-asphalt hover:bg-white"
                }`}
              >
                <span
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-md font-cond text-xs font-bold sm:h-7 sm:w-7 sm:text-sm ${
                    active ? "bg-signal text-asphalt" : "border border-line bg-white text-asphalt"
                  }`}
                >
                  {k + 1}
                </span>
                <span className="font-cond text-base font-bold leading-tight sm:text-xl">{s.short}</span>
              </button>
            );
          })}
        </div>

        {/* Keep all 4 panels mounted using hidden so browser translation mutations never break DOM unmount */}
        <div className="mt-6 overflow-hidden rounded-xl border border-line bg-chalk p-6 sm:p-8 lg:p-10">
          {steps.map((step, idx) => {
            const active = i === idx;
            return (
              <div
                key={step.short}
                id={`journey-panel-${idx}`}
                role="tabpanel"
                aria-labelledby={`journey-tab-${idx}`}
                hidden={!active}
                className={active ? "grid items-center gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:gap-12" : "hidden"}
              >
                <div>
                  <h3 className="font-cond text-3xl font-bold leading-tight text-asphalt sm:text-4xl">{step.t}</h3>
                  <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-mute">{step.d}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-sm text-asphalt">
                    {step.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-ok" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <Link
                      href={step.ctaHref}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
                    >
                      <span>{step.ctaLabel}</span>
                      <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="w-full">{step.v}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- payment (clean 2-column architectural comparison, no redundant widget) ---------- */

export function Payment() {
  const { t } = useI18n();
  const pSection = t.paymentSection;
  return (
    <section id="plata" className="bg-chalk py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-cond text-4xl font-bold tracking-[-0.015em] md:text-5xl">
                {pSection.title}
              </h2>
              <p className="mt-3 max-w-[60ch] text-lg text-mute">
                {pSection.subtitle}
              </p>
            </div>
            <Link
              href="/rambursari"
              className="text-sm font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
            >
              {pSection.refundLink}
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid overflow-hidden rounded border-2 border-asphalt bg-white lg:grid-cols-2 lg:divide-x lg:divide-line">
          {pSection.plans.map((p, k) => (
            <Reveal key={p.title} delay={k * 0.07} className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-cond text-3xl font-bold text-asphalt">{p.title}</h3>
                <span className="rounded-sm bg-signal/25 px-2.5 py-1 text-xs font-semibold text-asphalt">
                  {p.badge}
                </span>
              </div>
              <p className="mt-3 text-mute">{p.desc}</p>
              <ul className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm text-asphalt">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-ok" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14}>
          <PaymentMethodBadges />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- exam ---------- */

export function Exam() {
  const { t } = useI18n();
  const e = t.examSection;
  const icons = [ClockIcon, VideoCameraIcon, DocumentCheckIcon];
  const rules = e.rules.map((r, idx) => ({ Icon: icons[idx] ?? ClockIcon, ...r }));
  return (
    <section id="examen" className="bg-ink py-24 text-chalk">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <Reveal>
          <ExamMock />
        </Reveal>
        <div>
          <Reveal>
            <h2 className="font-cond text-4xl font-bold leading-[1.05] tracking-[-0.015em] md:text-5xl">
              {e.title}
            </h2>
            <p className="mt-4 max-w-[54ch] text-base text-chalk/80 sm:text-lg">
              {e.subtitle}
            </p>
          </Reveal>

          <ul className="mt-8 divide-y divide-chalk/15 border-y border-chalk/15">
            {rules.map(({ Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 0.06}>
                <li className="flex items-start gap-4 py-5">
                  <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded border border-chalk/20 bg-asphalt text-signal">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-cond text-xl font-bold text-chalk">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-chalk/75">{desc}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.2}>
            <Link
              href="/examen"
              className="mt-7 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-signal underline underline-offset-4 hover:text-white"
            >
              {e.cta}
              <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- real signs ---------- */

const FEATURED_SIGN_META = [
  { src: "/media/stop-axente-sever.webp", alt: "Indicatorul Oprire (Stop) în Axente Sever", span: "md:col-span-7" },
  { src: "/media/oprire-interzisa-bistrita.webp", alt: "Indicatorul Oprirea interzisă pe o stradă din Bistrița", span: "md:col-span-5" },
  { src: "/media/sens-giratoriu-timisoara.webp", alt: "Sens giratoriu în Piața Ionel I. C. Brătianu din Timișoara", span: "md:col-span-5" },
  { src: "/media/lucrari-transfagarasan.webp", alt: "Panou galben de avertizare Pericol de accidente pentru lucrări pe Transfăgărășan", span: "md:col-span-7" },
];

export function Signs() {
  const { locale } = useI18n();
  const x = LANDING_EXTRA[locale];
  return (
    <section className="bg-chalk py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 className="font-cond text-4xl font-bold tracking-[-0.015em] md:text-5xl">
            {x.signsTitle}
          </h2>
          <p className="mt-3 max-w-[62ch] text-lg text-mute">
            {x.signsSubtitleBefore}{" "}
            <Link
              href="/credite-imagini"
              className="font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
            >
              {x.signsLink}
            </Link>{" "}
            {x.signsSubtitleAfter}
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-12">
          {FEATURED_SIGN_META.map((s, idx) => (
            <Reveal key={s.src} delay={(idx % 2) * 0.08} className={s.span}>
              <Tilt max={3}>
              <figure>
                <Parallax src={s.src} alt={s.alt} className="aspect-[16/10] rounded shadow-card">
                  <div className="absolute inset-0 bg-gradient-to-t from-asphalt/70 via-transparent to-transparent" />
                  <figcaption className="absolute bottom-3 left-4 right-4 text-sm font-semibold text-chalk">
                    {x.featuredSigns[idx] ?? ""}
                  </figcaption>
                </Parallax>
              </figure>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- certificate ---------- */

export function Certificate() {
  const { t } = useI18n();
  const c = t.certSection;
  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <h2 className="font-cond text-4xl font-bold leading-[1.05] tracking-[-0.015em] md:text-5xl">
              {c.title}
            </h2>
            <p className="mt-4 max-w-[56ch] text-lg text-mute">
              {c.subtitleBefore}{" "}
              <Link
                href="/verificare"
                className="font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
              >
                {c.verifyLink}
              </Link>
              .
            </p>
          </Reveal>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {c.facts.map((fact, i) => (
              <Reveal key={fact} delay={i * 0.05}>
                <li className="flex items-center gap-2.5 text-asphalt">
                  <CheckIcon className="h-5 w-5 shrink-0 text-ok" aria-hidden="true" />
                  {fact}
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.2}>
            <p className="mt-6 rounded border border-asphalt/20 bg-chalk p-4 text-sm text-asphalt">
              {c.note}
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.08}>
          <CertMock />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- faq ---------- */

export function Faq() {
  const { t } = useI18n();
  const f = t.faqSection;
  return (
    <section id="faq" className="bg-chalk py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <Reveal>
          <h2 className="font-cond text-4xl font-bold tracking-[-0.015em] md:text-5xl">{f.title}</h2>
          <p className="mt-3 text-mute">
            {f.subtitleBefore}{" "}
            <Link href="/intrebari-frecvente" className="font-semibold text-sign underline underline-offset-4 hover:text-asphalt">
              {f.allQuestions}
            </Link>{" "}
            {f.or}{" "}
            <Link href="/contact" className="font-semibold text-sign underline underline-offset-4 hover:text-asphalt">
              {f.writeUs}
            </Link>
            .
          </p>
        </Reveal>
        <div className="space-y-3">
          {f.items.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.04}>
              <details className={`group ${card} open:shadow-lift`}>
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <ChevronDownIcon
                    className="h-5 w-5 shrink-0 text-mute transition-transform duration-300 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="border-t border-line px-5 py-4 text-mute">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- contact ---------- */

export function ContactSection() {
  const { locale } = useI18n();
  const x = LANDING_EXTRA[locale];
  const rows = [
    [EnvelopeIcon, x.contactRows[0], LEGAL_ENTITY.contactEmail],
    [PhoneIcon, x.contactRows[1], LEGAL_ENTITY.phonePlaceholder],
    [MapPinIcon, x.contactRows[2], LEGAL_ENTITY.addressPlaceholder],
  ] as const;
  return (
    <section id="contact" className="bg-white py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 className="font-cond text-4xl font-bold tracking-[-0.015em] md:text-5xl">
            {x.contactTitle}
          </h2>
          <p className="mt-3 max-w-[56ch] text-lg text-mute">
            {x.contactSubtitle}
          </p>
          <dl className="mt-8 space-y-5">
            {rows.map(([Icon, label, value]) => (
              <div key={label} className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded bg-signal/25">
                  <Icon className="h-5 w-5 text-asphalt" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-sm text-mute">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.08}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- final call to action ---------- */

export function FinalCta() {
  const { t } = useI18n();
  const fc = t.finalCta;
  return (
    <section id="inscriere" className="relative overflow-hidden bg-signal py-24 text-asphalt">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 className="max-w-[20ch] font-cond text-5xl font-bold leading-[1.02] tracking-[-0.02em] sm:text-6xl">
            {fc.title}
          </h2>
          <p className="mt-4 max-w-[52ch] text-lg text-asphalt/85">
            {fc.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <Link href={CTA_HREF} className={`${btn} bg-asphalt text-chalk shadow-lift hover:bg-ink`}>
                {fc.cta1}
              </Link>
            </Magnetic>
            <Link href="/categorii" className={btnGhostLight}>
              {fc.cta2}
            </Link>
          </div>
        </Reveal>
      </div>
      <div className="absolute inset-x-0 bottom-0">
        <DashLine />
      </div>
    </section>
  );
}


/* ---------- stats band (real product facts only) ---------- */

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce) {
      setN(to);
      return;
    }
    if (!inView) return;
    const c = animate(0, to, { duration: 1.4, ease: EASE_OUT, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, reduce, to]);
  return <span ref={ref}>{n}</span>;
}

export function StatsBand() {
  const { t } = useI18n();
  const sb = t.statsBand;
  const facts = [
    { n: 100, suffix: "%", l: sb.items[0] ?? "" },
    { n: 15, suffix: "", l: sb.items[1] ?? "" },
    { n: 72, suffix: sb.hoursSuffix, l: sb.items[2] ?? "" },
    { n: 30, suffix: sb.daysSuffix, l: sb.items[3] ?? "" },
  ];
  return (
    <section className="relative isolate overflow-hidden text-chalk">
      <div className="absolute inset-0 -z-10">
        <Parallax src="/media/dn7-brezoi.webp" alt="" className="h-full" />
      </div>
      <div className="absolute inset-0 -z-10 bg-asphalt/88" />
      <div className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <h2 className="font-cond text-4xl font-bold tracking-[-0.015em] md:text-5xl">
            {sb.title}
          </h2>
        </Reveal>
        <dl className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.l} delay={i * 0.08}>
              <div className="border-t border-chalk/25 pt-5">
                <dt className="font-cond text-5xl font-bold tabular-nums text-signal sm:text-6xl">
                  <CountUp to={f.n} />
                  {f.suffix}
                </dt>
                <dd className="mt-2 max-w-[26ch] text-sm text-chalk/85 sm:text-base">{f.l}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------- testimonials (staggered deck on white background) ---------- */

export function Testimonials() {
  const { t, locale } = useI18n();
  const ts = t.testimonialsSection;
  const items = getTestimonials(locale);
  if (items.length === 0) return null;

  return (
    <section id="marturii" className="scroll-mt-20 border-t border-line bg-white py-20 text-asphalt">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
            <div>
              <h2 className="font-cond text-4xl font-bold tracking-[-0.015em] text-asphalt md:text-5xl">
                {ts.title}
              </h2>
              <p className="mt-2 max-w-[58ch] text-base text-mute">
                {ts.subtitle}
              </p>
            </div>
            <Link
              href="/verificare"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
            >
              <span>{ts.cta}</span>
              <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>

      <div className="mt-8">
        <StaggerTestimonials items={items} />
      </div>
    </section>
  );
}
