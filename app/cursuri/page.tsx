import Link from "next/link";
import {
  ArrowUpRightIcon,
  CheckCircleIcon,
  ClockIcon,
  SpeakerWaveIcon,
} from "@heroicons/react/24/outline";
import { PublicHeader, PublicFooter } from "@/components/site-chrome";
import { PageHero } from "@/components/page-hero";
import { RealPhoto } from "@/components/real-photo";
import { Reveal } from "@/components/motion-kit";
import { localizeChapter } from "@/lib/data/category-i18n";
import { getCurrentUser, listChapters } from "@/lib/data/store";
import { getServerLocale } from "@/lib/i18n-server";
import type { Locale } from "@/lib/i18n";
import { btnPrimary, btnGhostDark, btnGhostLight } from "@/lib/ui";

export const metadata = { title: "Cursuri pe capitole" };
export const dynamic = "force-dynamic";

const COURSES_COPY: Record<
  Locale,
  {
    heroTitle: string;
    heroSubtitle: string;
    ctaUser: string;
    ctaGuest: string;
    ctaCats: string;
    asideChapters: string;
    asideDuration: string;
    asideNote: string;
    progTitle: string;
    progSubtitle: string;
    progLink: string;
    chapterPrefix: string;
    audioBadge: string;
    bottomTitle: string;
    bottomSubtitle: string;
    bottomGuest: string;
    bottomCats: string;
  }
> = {
  ro: {
    heroTitle: "Lecții reale, nu desene schematice.",
    heroSubtitle:
      "Programa completă este ilustrată cu fotografii reale din trafic și însoțită de redare audio la fiecare lecție.",
    ctaUser: "Deschide capitolele",
    ctaGuest: "Începe pregătirea",
    ctaCats: "Alege categoria potrivită",
    asideChapters: "Capitole active",
    asideDuration: "Durată studiu",
    asideNote: "Include rezumat, lecție completă audio și test explicat la fiecare capitol.",
    progTitle: "Programa cursurilor pe capitole",
    progSubtitle: "După achitarea primei tranșe, toate capitolele și testele categoriei tale se deblochează automat.",
    progLink: "Cum funcționează evaluarea adaptivă",
    chapterPrefix: "Capitolul",
    audioBadge: "Audio",
    bottomTitle: "Acces complet la lecții, audio și teste de capitol",
    bottomSubtitle: "Alege categoria de permis și deblochează programa completă imediat după prima plată.",
    bottomGuest: "Înscrie-te acum",
    bottomCats: "Vezi categoriile și prețurile",
  },
  fr: {
    heroTitle: "Des leçons concrètes, avec de vraies photos.",
    heroSubtitle:
      "Chaque chapitre s'appuie sur de vraies situations routières, un résumé clair, la lecture audio complète et des quiz commentés.",
    ctaUser: "Ouvrir mes chapitres",
    ctaGuest: "Commencer la formation",
    ctaCats: "Choisir ma catégorie",
    asideChapters: "Chapitres actifs",
    asideDuration: "Durée totale",
    asideNote: "Inclut un résumé, l'écoute audio intégrale et un quiz corrigé par chapitre.",
    progTitle: "Programme des cours par chapitres",
    progSubtitle: "Dès le premier versement, tous les chapitres et tests de votre catégorie sont ouverts.",
    progLink: "Voir comment fonctionne l'évaluation",
    chapterPrefix: "Chapitre",
    audioBadge: "Audio",
    bottomTitle: "Accès complet aux cours, à l'audio et aux tests",
    bottomSubtitle: "Sélectionnez votre catégorie et démarrez vos révisions dès votre premier règlement.",
    bottomGuest: "S'inscrire maintenant",
    bottomCats: "Voir les catégories et tarifs",
  },
  en: {
    heroTitle: "Real lessons, not schematic drawings.",
    heroSubtitle:
      "Structured road-code chapters illustrated with authentic traffic photographs and full audio narration.",
    ctaUser: "Open chapters",
    ctaGuest: "Start learning",
    ctaCats: "Choose your category",
    asideChapters: "Active chapters",
    asideDuration: "Study time",
    asideNote: "Includes a clear summary, full audio lesson and explained chapter quiz.",
    progTitle: "Chapter-by-chapter curriculum",
    progSubtitle: "All chapters and quizzes for your category unlock automatically after your first payment.",
    progLink: "How adaptive review works",
    chapterPrefix: "Chapter",
    audioBadge: "Audio",
    bottomTitle: "Full access to lessons, audio and chapter quizzes",
    bottomSubtitle: "Pick your driving category and unlock the complete syllabus after your first payment.",
    bottomGuest: "Enroll now",
    bottomCats: "View categories & prices",
  },
  es: {
    heroTitle: "Lecciones reales, sin dibujos esquemáticos.",
    heroSubtitle:
      "Temario completo ilustrado con fotografías reales de tráfico y narración de audio en cada capítulo.",
    ctaUser: "Abrir capítulos",
    ctaGuest: "Empezar formación",
    ctaCats: "Elegir categoría",
    asideChapters: "Capítulos activos",
    asideDuration: "Duración total",
    asideNote: "Incluye resumen, lección completa en audio y test explicado por capítulo.",
    progTitle: "Programa de cursos por capítulos",
    progSubtitle: "Tras la primera cuota, todos los temas y tests de tu categoría se desbloquean al instante.",
    progLink: "Cómo funciona el repaso adaptativo",
    chapterPrefix: "Capítulo",
    audioBadge: "Audio",
    bottomTitle: "Acceso completo a lecciones, audio y tests",
    bottomSubtitle: "Elige tu categoría de permiso y accede a todo el temario desde el primer pago.",
    bottomGuest: "Inscribirse ahora",
    bottomCats: "Ver categorías y tarifas",
  },
};

export default async function PublicCoursesPage() {
  const [user, chapters, locale] = await Promise.all([getCurrentUser(), listChapters(), getServerLocale()]);
  const totalMinutes = chapters.reduce((acc, ch) => acc + ch.minutes, 0);
  const c = COURSES_COPY[locale];

  return (
    <>
      <PublicHeader loggedIn={Boolean(user)} />
      <main>
        <PageHero
          title={c.heroTitle}
          subtitle={c.heroSubtitle}
          image={{
            src: "/media/bucuresti-ploaie.webp",
            alt: c.heroTitle,
            objectPosition: "object-[50%_55%]",
          }}
          actions={
            <>
              <Link href={user ? "/capitole" : "/inscriere"} className={btnPrimary}>
                {user ? c.ctaUser : c.ctaGuest}
              </Link>
              <Link href="/categorii" className={btnGhostDark}>
                {c.ctaCats}
              </Link>
            </>
          }
          aside={
            <div className="rounded-2xl border border-white/20 bg-asphalt/90 p-5">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="border-r border-white/15 pr-3">
                  <div className="font-mono text-xs text-white/70">{c.asideChapters}</div>
                  <div className="mt-1 font-cond text-3xl font-bold tabular-nums text-white">{chapters.length}</div>
                </div>
                <div>
                  <div className="font-mono text-xs text-white/70">{c.asideDuration}</div>
                  <div className="mt-1 font-cond text-3xl font-bold tabular-nums text-signal-light">
                    ~{totalMinutes} min
                  </div>
                </div>
              </div>
              <div className="mt-4 border-t border-white/15 pt-3 text-xs text-white/80">{c.asideNote}</div>
            </div>
          }
        />

        <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
            <div>
              <h2 className="font-cond text-3xl font-bold tracking-[-0.015em] text-asphalt sm:text-4xl">
                {c.progTitle}
              </h2>
              <p className="mt-2 max-w-[62ch] text-base text-mute">{c.progSubtitle}</p>
            </div>
            <Link
              href="/cum-functioneaza"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
            >
              <span>{c.progLink}</span>
              <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 space-y-8">
            {chapters.map((ch, idx) => {
              const loc = localizeChapter(ch, locale);
              return (
                <Reveal key={ch.id} delay={idx * 0.03}>
                  <article className="overflow-hidden rounded-2xl border border-line bg-white shadow-card lg:grid lg:grid-cols-[0.42fr_0.58fr]">
                    <div className="relative aspect-[16/10] bg-asphalt lg:aspect-auto lg:min-h-[260px]">
                      <RealPhoto slug={ch.cover_media_slug} className="h-full w-full rounded-none border-0" />
                      <div className="absolute left-3.5 top-3.5 rounded-lg bg-signal px-3 py-1 font-mono text-xs font-semibold text-white">
                        {c.chapterPrefix} {idx + 1}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:p-8">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <h3 className="font-cond text-2xl font-bold text-asphalt sm:text-3xl">{loc.title}</h3>
                          <div className="flex items-center gap-3 font-mono text-xs text-mute">
                            <span className="inline-flex items-center gap-1">
                              <ClockIcon className="h-4 w-4 text-asphalt" aria-hidden="true" />
                              <span>~{ch.minutes} min</span>
                            </span>
                            <span className="inline-flex items-center gap-1 rounded bg-chalk px-2 py-1 text-asphalt">
                              <SpeakerWaveIcon className="h-3.5 w-3.5 text-sign" aria-hidden="true" />
                              <span>{c.audioBadge}</span>
                            </span>
                          </div>
                        </div>

                        <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-mute sm:text-base">{loc.summary}</p>

                        <ul className="mt-5 grid gap-2 sm:grid-cols-1">
                          {loc.keyPoints.map((kp) => (
                            <li key={kp} className="flex items-start gap-2.5 text-sm text-asphalt">
                              <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-ok" aria-hidden="true" />
                              <span>{kp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-line bg-white p-8 shadow-card">
            <div>
              <h2 className="font-cond text-2xl font-bold text-asphalt sm:text-3xl">{c.bottomTitle}</h2>
              <p className="mt-2 max-w-[60ch] text-sm text-mute sm:text-base">{c.bottomSubtitle}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={user ? "/capitole" : "/inscriere"} className={btnPrimary}>
                {user ? c.ctaUser : c.bottomGuest}
              </Link>
              <Link href="/categorii" className={btnGhostLight}>
                {c.bottomCats}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
