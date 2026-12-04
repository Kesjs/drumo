"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, ChevronDown, ArrowRight, Play, Pause, Check } from "lucide-react";
import {
  ArrowUpRightIcon,
  PlayIcon,
  PauseIcon,
  CheckIcon,
  ClockIcon,
  ChartBarIcon,
  VideoCameraIcon,
  DocumentCheckIcon,
} from "@heroicons/react/24/outline";
import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";
import {
  SignupStepMock,
  ChapterMock,
  AdaptiveMock,
  ExamMock,
} from "./mockups";

import { Reveal, Pic, Parallax, DashLine } from "./motion-kit";
import { EASE_OUT, CTA_HREF, btn, btnPrimary, btnGhostDark, btnGhostLight } from "@/lib/ui";
import { getTestimonials } from "@/lib/testimonials";
import type { Locale } from "@/lib/i18n";
import { useI18n } from "./i18n-provider";

const LANDING_EXTRA: Record<
  Locale,
  {
    heroPrev: string;
    heroNext: string;
    aboutPhotoNote: string;
    aboutTitle: string;
    aboutSubtitle: string;
    aboutMore: string;
    aboutPrinciples: [string, string][];
    benefitsTitle: string;
    benefitsSubtitle: string;
    benefitsCta: string;
    benefits: [string, string][];
    howTitle: string;
    howSubtitle: string;
    howCta: string;
    phases: { t: string; d: string; img: string; alt: string }[];
    journeyAria: string;
    videoPlay: string;
    videoPause: string;
  }
> = {
  ro: {
    heroPrev: "Diapozitivul anterior",
    heroNext: "Diapozitivul următor",
    aboutPhotoNote: "Fotografii reale din trafic și cursuri structurate.",
    aboutTitle: "Creat să înțelegi regulile, nu doar să memorezi grile.",
    aboutSubtitle:
      "PermiStart reunește lecții clare pe capitole, fotografii reale din trafic, audio integral și examen online supravegheat.",
    aboutMore: "Despre PermiStart și întrebări frecvente",
    aboutPrinciples: [
      ["Tarife transparente", "O singură taxă pe categorie, fără abonament lunar."],
      ["Pregătire adaptivă", "Întrebările revin exact pe temele la care greșești."],
      ["Atestat verificabil", "Cod QR și serie unică verificabile public."],
      ["Date protejate", "Documente criptate și șterse automat în 30 de zile."],
    ],
    benefitsTitle: "Servicii și avantaje",
    benefitsSubtitle: "Tot ce ai nevoie ca să ajungi pregătit la examen, fără drumuri și fără abonament.",
    benefitsCta: "Vezi toate serviciile",
    benefits: [
      ["În ritmul tău", "Studiezi și dai testul când vrei, de pe telefon sau calculator."],
      ["Evaluare adaptivă", "Întrebările insistă pe punctele tale slabe, nu la întâmplare."],
      ["Examen supravegheat", "Cameră activă, cronometru pe întrebare și explicații la final."],
      ["Atestat cu cod QR", "Serie unică verificabilă public în câteva secunde."],
    ],
    howTitle: "Cum funcționează, în trei pași.",
    howSubtitle: "Un parcurs simplu, de la alegerea categoriei până la obținerea atestatului.",
    howCta: "Vezi etapele în detaliu",
    phases: [
      {
        t: "Alegi categoria și te înscrii",
        d: "Selectezi categoria dorită, verifici identitatea și achiți taxa integral sau în tranșe. Cursurile pornesc de la prima plată.",
        img: "/media/chisineu-cris.webp",
        alt: "Panou rutier de direcții pe drum național",
      },
      {
        t: "Înveți și te testezi",
        d: "Parcurgi capitolele cu fotografii reale și audio, apoi consolidezi lacunele cu testul adaptiv.",
        img: "/media/copii-fagaras.webp",
        alt: "Indicator rutier real în trafic urban",
      },
      {
        t: "Dai examenul și primești atestatul",
        d: "Când ești pregătit și soldul e achitat, intri în examen și primești atestatul PDF cu QR pe e-mail.",
        img: "/media/drum-dn7a.webp",
        alt: "Drum național din România",
      },
    ],
    journeyAria: "Etapele platformei",
    videoPlay: "Redă videoclipul",
    videoPause: "Pune pauză",
  },
  fr: {
    heroPrev: "Diapositive précédente",
    heroNext: "Diapositive suivante",
    aboutPhotoNote: "Des situations réelles filmées et photographiées sur route.",
    aboutTitle: "Pensé pour comprendre la route, pas juste cocher des QCM.",
    aboutSubtitle:
      "PermiStart réunit des cours structurés par chapitres, une lecture audio fluide, de vraies photos de circulation et un examen en ligne encadré.",
    aboutMore: "Découvrir notre approche et la FAQ",
    aboutPrinciples: [
      ["Tarifs sans surprise", "Un seul tarif par catégorie, sans aucun abonnement mensuel."],
      ["Révision ciblée", "Les exercices reviennent sur vos erreurs jusqu'à maîtrise."],
      ["Suivi complet", "Cours illustrés, audio intégral et évaluation de niveau."],
      ["Données protégées", "Pièces chiffrées et supprimées automatiquement sous 30 jours."],
    ],
    benefitsTitle: "Nos services en un coup d'œil",
    benefitsSubtitle: "L'essentiel pour vous préparer sereinement, sur mobile comme sur ordinateur.",
    benefitsCta: "Découvrir tous nos services",
    benefits: [
      ["À votre rythme", "Avancez quand vous voulez, depuis chez vous ou en déplacement."],
      ["Entraînement adaptatif", "Le programme insiste sur les notions qui vous posent problème."],
      ["Examen encadré", "Chronomètre par question, caméra active et correction détaillée."],
      ["Attestation QR", "Un document numérique vérifiable en ligne en quelques secondes."],
    ],
    howTitle: "Comment ça marche, en 3 étapes.",
    howSubtitle: "Un parcours simple et guidé, de votre inscription jusqu'au test final.",
    howCta: "Voir le détail des étapes",
    phases: [
      {
        t: "Choisissez votre catégorie",
        d: "Sélectionnez votre permis (A, B, C ou D), complétez votre inscription et débloquez vos cours dès le premier versement.",
        img: "/media/chisineu-cris.webp",
        alt: "Signalisation directionnelle réelle sur route",
      },
      {
        t: "Apprenez avec photos et audio",
        d: "Parcourez chaque chapitre avec des images réelles de circulation, écoutez les leçons et corrigez vos lacunes.",
        img: "/media/copii-fagaras.webp",
        alt: "Panneau de signalisation réel en ville",
      },
      {
        t: "Passez l'examen en ligne",
        d: "Dès que votre niveau est validé et le solde réglé, passez le test surveillé et recevez votre attestation QR par e-mail.",
        img: "/media/drum-dn7a.webp",
        alt: "Route de campagne dégagée",
      },
    ],
    journeyAria: "Étapes du parcours",
    videoPlay: "Lire la vidéo",
    videoPause: "Mettre en pause",
  },
  en: {
    heroPrev: "Previous slide",
    heroNext: "Next slide",
    aboutPhotoNote: "Real road photography and structured audio lessons.",
    aboutTitle: "Built to understand traffic rules, not memorize guesses.",
    aboutSubtitle:
      "PermiStart brings together clear chapter lessons, real traffic scenes, full audio narration, and supervised online theory testing.",
    aboutMore: "About PermiStart & FAQ",
    aboutPrinciples: [
      ["Clear single fee", "One flat price per category with zero monthly subscriptions."],
      ["Adaptive review", "Practice focuses directly on the topics you miss."],
      ["Verifiable proof", "Unique serial and QR code verifiable publicly online."],
      ["Protected identity", "Encrypted ID files automatically purged within 30 days."],
    ],
    benefitsTitle: "Services at a glance",
    benefitsSubtitle: "Everything you need to prepare smoothly from phone or laptop.",
    benefitsCta: "Explore all services",
    benefits: [
      ["At your own pace", "Study and test whenever suits you best, anywhere."],
      ["Adaptive training", "Questions target your weak spots instead of random noise."],
      ["Supervised exam", "Active webcam, per-question timer, and full review."],
      ["QR certificate", "Digital completion proof verifiable in seconds."],
    ],
    howTitle: "How it works, in 3 steps.",
    howSubtitle: "A clear, guided path from choosing your category to your final test.",
    howCta: "See every step in detail",
    phases: [
      {
        t: "Pick your category & enroll",
        d: "Choose your licence class, confirm your details, and unlock courses immediately from your first installment.",
        img: "/media/chisineu-cris.webp",
        alt: "Directional road signage",
      },
      {
        t: "Study with real photos & audio",
        d: "Go through chapters with authentic road scenes, listen to audio lessons, and drill weak topics.",
        img: "/media/copii-fagaras.webp",
        alt: "Real urban warning sign",
      },
      {
        t: "Take the exam online",
        d: "Once ready and paid in full, enter the supervised exam room and receive your QR certificate by email.",
        img: "/media/drum-dn7a.webp",
        alt: "Open scenic road",
      },
    ],
    journeyAria: "Platform steps",
    videoPlay: "Play video",
    videoPause: "Pause video",
  },
  es: {
    heroPrev: "Diapositiva anterior",
    heroNext: "Siguiente diapositiva",
    aboutPhotoNote: "Fotografías reales de tráfico y lecciones con audio.",
    aboutTitle: "Diseñado para entender las normas, no solo memorizar tests.",
    aboutSubtitle:
      "PermiStart reúne lecciones claras por capítulos, escenas reales de tráfico, audio completo y examen teórico supervisado.",
    aboutMore: "Sobre nosotros y preguntas frecuentes",
    aboutPrinciples: [
      ["Tarifas claras", "Pago único por categoría, sin cuotas mensuales ocultas."],
      ["Repaso adaptativo", "Los ejercicios insisten en tus puntos débiles."],
      ["Certificado QR", "Serie única y código QR verificables online."],
      ["Datos protegidos", "Documentos cifrados y eliminados en 30 días."],
    ],
    benefitsTitle: "Nuestros servicios de un vistazo",
    benefitsSubtitle: "Todo lo necesario para prepararte con calma desde el móvil u ordenador.",
    benefitsCta: "Ver todos los servicios",
    benefits: [
      ["A tu ritmo", "Estudia y practica en cualquier horario desde casa."],
      ["Test adaptativo", "Preguntas enfocadas en los temas que necesitas reforzar."],
      ["Examen supervisado", "Cámara activa, cronómetro por pregunta y corrección."],
      ["Certificado QR", "Acreditación digital verificable al instante."],
    ],
    howTitle: "Cómo funciona, en 3 pasos.",
    howSubtitle: "Un camino claro desde la inscripción hasta tu examen teórico.",
    howCta: "Ver el detalle paso a paso",
    phases: [
      {
        t: "Elige categoría e inscríbete",
        d: "Selecciona tu permiso, confirma tus datos y abre todos los capítulos desde el primer pago.",
        img: "/media/chisineu-cris.webp",
        alt: "Señalización vial real",
      },
      {
        t: "Aprende con fotos y audio",
        d: "Avanza por cada tema con fotos reales de carretera, audio completo y tests explicados.",
        img: "/media/copii-fagaras.webp",
        alt: "Señal de tráfico urbana",
      },
      {
        t: "Realiza el examen online",
        d: "Cuando estés listo y con el saldo completado, accede al examen y recibe tu certificado QR por correo.",
        img: "/media/drum-dn7a.webp",
        alt: "Carretera abierta",
      },
    ],
    journeyAria: "Etapas de la plataforma",
    videoPlay: "Reproducir vídeo",
    videoPause: "Pausar vídeo",
  },
};

/* ---------- dynamic slider hero ---------- */

const HERO_MEDIA = [
  {
    src: "/media/autostrada-sibiu.webp",
    primaryHref: "/categorii",
    secondaryHref: "/inscriere",
  },
  {
    src: "/media/nadlac-frontiera.webp",
    primaryHref: "/categorii",
    secondaryHref: "/cum-functioneaza",
  },
  {
    src: "/media/e79-baile-felix.webp",
    primaryHref: "/inscriere",
    secondaryHref: "/contact",
  },
] as const;

export function Hero() {
  const { t, locale } = useI18n();
  const x = LANDING_EXTRA[locale];
  const reduce = useReducedMotion();
  const [slide, setSlide] = useState(0);
  const slides = t.heroSlides;
  const count = slides.length;

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setSlide((prev) => (prev + 1) % count);
    }, 6500);
    return () => window.clearInterval(id);
  }, [count, reduce]);

  const activeSlide = slides[slide] ?? slides[0];
  const media = HERO_MEDIA[slide] ?? HERO_MEDIA[0];

  return (
    <section className="relative isolate flex min-h-[78svh] items-center overflow-hidden bg-asphalt text-white sm:min-h-[84svh]">
      {/* Background slider */}
      <AnimatePresence mode="wait">
        <motion.div
          key={media.src}
          aria-hidden="true"
          initial={reduce ? false : { opacity: 0.35, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduce ? undefined : { opacity: 0.25 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="absolute inset-0 -z-10"
        >
          <Pic src={media.src} alt="" eager className="object-[50%_55%]" />
        </motion.div>
      </AnimatePresence>

      {/* Crisp deep blue-slate scrim for readability */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#0b1630]/60" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#091124]/90 via-[#0b1630]/60 to-[#0b1630]/25"
      />

      {/* Main content */}
      <div className="mx-auto w-full max-w-6xl px-5 pb-20 pt-28 sm:pb-24 sm:pt-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${locale}-${slide}`}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="max-w-2xl"
          >
            <h1 className="max-w-[16ch] font-cond text-4xl font-bold leading-[1.04] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
              {activeSlide.title}
            </h1>
            <p className="mt-3 max-w-[46ch] text-base text-white/90 sm:text-lg">{activeSlide.subtitle}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href={media.primaryHref} className={btnPrimary}>
                <span>{activeSlide.ctaPrimary}</span>
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href={media.secondaryHref} className={btnGhostDark}>
                {activeSlide.ctaSecondary}
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom slide controls */}
        <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/15 pt-5">
          <div className="flex items-center gap-2">
            {slides.map((s, idx) => {
              const active = idx === slide;
              return (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setSlide(idx)}
                  aria-label={`${idx + 1}: ${s.title}`}
                  aria-pressed={active}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    active ? "w-8 bg-signal-light" : "w-2.5 bg-white/35 hover:bg-white/60"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSlide((prev) => (prev - 1 + count) % count)}
              aria-label={x.heroPrev}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-asphalt/55 text-white transition-colors hover:border-signal-light hover:bg-signal"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setSlide((prev) => (prev + 1) % count)}
              aria-label={x.heroNext}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-asphalt/55 text-white transition-colors hover:border-signal-light hover:bg-signal"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- driving school video + categories CTA (replaces categories list on home) ---------- */

export function HomeVideoSection() {
  const { t, locale } = useI18n();
  const x = LANDING_EXTRA[locale];
  const v = t.homeVideo;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(true);

  function togglePlay() {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  }

  return (
    <section id="categorii" className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <Reveal>
          <h2 className="font-cond text-4xl font-bold leading-[1.06] tracking-[-0.015em] text-asphalt md:text-5xl">
            {v.title}
          </h2>
          <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-mute sm:text-lg">{v.subtitle}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/categorii" className={btnPrimary}>
              <span>{v.cta}</span>
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/cum-functioneaza" className={btnGhostLight}>
              {v.secondaryCta}
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative overflow-hidden rounded-2xl border border-line bg-asphalt shadow-lift">
            <video
              ref={videoRef}
              src="/media/driving-lesson.webm"
              poster="/media/sens-giratoriu-timisoara.webp"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={v.videoLabel}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-asphalt/50 via-transparent to-transparent" />
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? x.videoPause : x.videoPlay}
              className="absolute bottom-3.5 right-3.5 inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-asphalt/80 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-signal"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{playing ? x.videoPause : x.videoPlay}</span>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- about (concise on home, links to /despre-noi + FAQ) ---------- */

const ABOUT_IMAGE = {
  src: "/media/calea-victoriei.webp",
  alt: "Circulation urbaine et signalisation routière",
};

export function About() {
  const { locale } = useI18n();
  const x = LANDING_EXTRA[locale];
  return (
    <section id="despre-noi" className="border-y border-line bg-chalk py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
        <Reveal>
          <Parallax src={ABOUT_IMAGE.src} alt={ABOUT_IMAGE.alt} className="aspect-[4/3] rounded-2xl shadow-lift" />
        </Reveal>

        <div>
          <Reveal>
            <h2 className="font-cond text-4xl font-bold leading-[1.06] tracking-[-0.015em] text-asphalt md:text-5xl">
              {x.aboutTitle}
            </h2>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-mute sm:text-lg">{x.aboutSubtitle}</p>
          </Reveal>
          <dl className="mt-7 grid gap-4 sm:grid-cols-2">
            {x.aboutPrinciples.map(([title, desc], i) => (
              <Reveal key={title} delay={i * 0.06}>
                <div className="rounded-xl border border-line bg-white p-4">
                  <dt className="flex items-center gap-2 font-semibold text-asphalt">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-signal/10 text-signal">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{title}</span>
                  </dt>
                  <dd className="mt-1.5 text-sm text-mute">{desc}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
          <Reveal delay={0.18}>
            <Link
              href="/despre-noi"
              className="mt-7 inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
            >
              <span>{x.aboutMore}</span>
              <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- services / benefits overview ---------- */

export function Benefits() {
  const { locale } = useI18n();
  const x = LANDING_EXTRA[locale];
  const icons = [ClockIcon, ChartBarIcon, VideoCameraIcon, DocumentCheckIcon];
  const items = x.benefits.map(([title, desc], idx) => ({ Icon: icons[idx], t: title, d: desc }));
  return (
    <section id="servicii" className="border-b border-line bg-chalk py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-cond text-4xl font-bold tracking-[-0.015em] text-asphalt md:text-5xl">
                {x.benefitsTitle}
              </h2>
              <p className="mt-2.5 max-w-[54ch] text-base text-mute sm:text-lg">{x.benefitsSubtitle}</p>
            </div>
            <Link
              href="/servicii"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
            >
              <span>{x.benefitsCta}</span>
              <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ Icon, t: title, d }, i) => (
            <li key={title}>
              <Reveal
                delay={i * 0.06}
                className="group h-full rounded-2xl border border-line bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-signal/40"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-signal/10 text-signal transition-colors group-hover:bg-signal group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-cond text-2xl font-bold text-asphalt">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{d}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- how it works (3 concise phases on home) ---------- */

export function HowItWorks() {
  const { locale } = useI18n();
  const x = LANDING_EXTRA[locale];
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section id="cum-functioneaza" className="bg-asphalt py-20 text-white sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <h2 className="font-cond text-4xl font-bold leading-[1.06] tracking-[-0.015em] md:text-5xl">
              {x.howTitle}
            </h2>
            <p className="mt-4 max-w-[40ch] text-base text-white/75 sm:text-lg">{x.howSubtitle}</p>
            <Link href="/cum-functioneaza" className={`${btnPrimary} mt-7`}>
              {x.howCta}
            </Link>
          </Reveal>
        </div>

        <ol ref={ref} className="relative space-y-12 pl-14 sm:pl-16">
          <span aria-hidden="true" className="absolute bottom-2 left-[19px] top-2 w-0.5 bg-white/15 sm:left-[23px]" />
          <motion.span
            aria-hidden="true"
            style={reduce ? { scaleY: 1 } : { scaleY }}
            className="absolute bottom-2 left-[19px] top-2 w-0.5 origin-top bg-signal-light sm:left-[23px]"
          />
          {x.phases.map((p, i) => (
            <li key={p.t} className="relative">
              <span className="absolute -left-14 top-0 grid h-10 w-10 place-items-center rounded-xl bg-signal font-cond text-xl font-bold text-white shadow-card sm:-left-16 sm:h-12 sm:w-12 sm:text-2xl">
                {i + 1}
              </span>
              <Reveal>
                <h3 className="font-cond text-2xl font-bold sm:text-3xl">{p.t}</h3>
                <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-white/75 sm:text-base">{p.d}</p>
                <Parallax src={p.img} alt={p.alt} className="mt-5 aspect-[16/9] rounded-xl shadow-lift" />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 4-stage product journey (kept as requested) ---------- */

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
    <section id="parcurs" className="bg-chalk py-20 sm:py-24">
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
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-line bg-white px-3.5 text-sm font-medium text-mute transition-colors hover:border-signal hover:text-asphalt"
            >
              {auto ? <PauseIcon className="h-4 w-4" aria-hidden="true" /> : <PlayIcon className="h-4 w-4" aria-hidden="true" />}
              <span hidden={!auto}>{j.autoPlay}</span>
              <span hidden={auto}>{j.chooseStep}</span>
            </button>
          )}
        </div>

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
                    : "border-line bg-white text-asphalt hover:border-signal/50"
                }`}
              >
                <span
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-md font-cond text-xs font-bold sm:h-7 sm:w-7 sm:text-sm ${
                    active ? "bg-signal text-white" : "border border-line bg-chalk text-asphalt"
                  }`}
                >
                  {k + 1}
                </span>
                <span className="font-cond text-base font-bold leading-tight sm:text-xl">{s.short}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8 lg:p-10">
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

/* ---------- stats band ---------- */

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
    <section className="relative isolate overflow-hidden text-white">
      <div className="absolute inset-0 -z-10">
        <Parallax src="/media/dn7-brezoi.webp" alt="" className="h-full" />
      </div>
      <div className="absolute inset-0 -z-10 bg-asphalt/88" />
      <div className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <h2 className="font-cond text-4xl font-bold tracking-[-0.015em] md:text-5xl">{sb.title}</h2>
        </Reveal>
        <dl className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.l} delay={i * 0.08}>
              <div className="border-t border-white/25 pt-5">
                <dt className="font-cond text-5xl font-bold tabular-nums text-signal-light sm:text-6xl">
                  <CountUp to={f.n} />
                  {f.suffix}
                </dt>
                <dd className="mt-2 max-w-[26ch] text-sm text-white/85 sm:text-base">{f.l}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------- testimonials ---------- */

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
              <p className="mt-2 max-w-[58ch] text-base text-mute">{ts.subtitle}</p>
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

/* ---------- quick faq ---------- */

export function QuickFaq() {
  const { t } = useI18n();
  const faq = t.faqSection;
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  if (!faq || faq.items.length === 0) return null;

  return (
    <section id="intrebari-frecvente" className="scroll-mt-20 border-t border-line bg-chalk py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
        <Reveal>
          <h2 className="font-cond text-4xl font-bold leading-[1.06] tracking-[-0.015em] text-asphalt md:text-5xl">
            {faq.title}
          </h2>
          <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-mute sm:text-lg">
            {faq.subtitleBefore}{" "}
            <Link
              href="/intrebari-frecvente"
              className="font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
            >
              {faq.allQuestions}
            </Link>{" "}
            {faq.or}{" "}
            <Link
              href="/contact"
              className="font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
            >
              {faq.writeUs}
            </Link>
            .
          </p>
        </Reveal>

        <div className="space-y-3">
          {faq.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-asphalt transition-colors hover:bg-chalk/60 sm:px-6 sm:py-5"
                >
                  <span className="text-base sm:text-lg">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-mute transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-signal" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-line/70 px-5 py-4 text-sm leading-relaxed text-mute sm:px-6 sm:text-base">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- final call to action ---------- */

export function FinalCta() {
  const { t } = useI18n();
  const fc = t.finalCta;
  return (
    <section id="inscriere" className="relative overflow-hidden bg-signal py-20 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 className="max-w-[20ch] font-cond text-4xl font-bold leading-[1.04] tracking-[-0.02em] sm:text-6xl">
            {fc.title}
          </h2>
          <p className="mt-4 max-w-[52ch] text-base text-white/90 sm:text-lg">{fc.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={CTA_HREF}
              className={`${btn} bg-white text-asphalt shadow-lift hover:bg-chalk`}
            >
              {fc.cta1}
            </Link>
            <Link href="/categorii" className={btnGhostDark}>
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
