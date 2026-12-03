import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { PublicHeader, PublicFooter } from "@/components/site-chrome";
import { Pic } from "@/components/motion-kit";
import { getCategoryMedia } from "@/lib/data/category-media";
import { localizeCategory, localizeChapter } from "@/lib/data/category-i18n";
import { formatMoney } from "@/lib/domain/money";
import { getCategoryBySlug, getCurrentUser, listChapters } from "@/lib/data/store";
import { getServerLocale, getServerMessages } from "@/lib/i18n-server";
import type { Locale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

const DETAIL_COPY: Record<
  Locale,
  {
    back: string;
    catPrefix: string;
    feeLabel: string;
    firstFrom: string;
    maxInst: string;
    instSuffix: string;
    enrollBtn: string;
    vehiclesTitle: string;
    examTitle: string;
    minAge: string;
    years: string;
    qCount: string;
    passMark: string;
    correct: string;
    timePerQ: string;
    seconds: string;
    chaptersTitle: string;
    chaptersDesc: string;
    chapterLabel: string;
  }
> = {
  ro: {
    back: "Toate categoriile",
    catPrefix: "Categoria",
    feeLabel: "Taxă unică de categorie",
    firstFrom: "Prima tranșă de la",
    maxInst: "max.",
    instSuffix: "tranșe",
    enrollBtn: "Înscrie-te pentru",
    vehiclesTitle: "Vehicule încadrate",
    examTitle: "Structura examenului pe platformă",
    minAge: "Vârstă minimă legală",
    years: "ani",
    qCount: "Număr întrebări examen",
    passMark: "Prag minim admis",
    correct: "corecte",
    timePerQ: "Timp per întrebare",
    seconds: "secunde",
    chaptersTitle: "Capitole incluse în pregătire",
    chaptersDesc: "Fiecare capitol conține rezumat, lecție cu fotografii reale, audio și test explicat.",
    chapterLabel: "Capitolul",
  },
  fr: {
    back: "Toutes les catégories",
    catPrefix: "Catégorie",
    feeLabel: "Tarif unique de formation",
    firstFrom: "1re tranche dès",
    maxInst: "max.",
    instSuffix: "tranches",
    enrollBtn: "S'inscrire en",
    vehiclesTitle: "Véhicules couverts",
    examTitle: "Format de l'examen sur la plateforme",
    minAge: "Âge minimum légal",
    years: "ans",
    qCount: "Nombre de questions",
    passMark: "Seuil de réussite",
    correct: "bonnes réponses",
    timePerQ: "Temps par question",
    seconds: "secondes",
    chaptersTitle: "Chapitres inclus dans la formation",
    chaptersDesc: "Chaque chapitre comprend un résumé, une leçon illustrée, l'audio complet et un quiz commenté.",
    chapterLabel: "Chapitre",
  },
  en: {
    back: "All categories",
    catPrefix: "Category",
    feeLabel: "Single category fee",
    firstFrom: "First installment from",
    maxInst: "max.",
    instSuffix: "installments",
    enrollBtn: "Enroll for",
    vehiclesTitle: "Covered vehicles",
    examTitle: "Platform exam structure",
    minAge: "Minimum legal age",
    years: "years",
    qCount: "Exam questions",
    passMark: "Pass mark",
    correct: "correct",
    timePerQ: "Time per question",
    seconds: "seconds",
    chaptersTitle: "Chapters included in training",
    chaptersDesc: "Each chapter includes a summary, real-photo lesson, audio narration and explained quiz.",
    chapterLabel: "Chapter",
  },
  es: {
    back: "Todas las categorías",
    catPrefix: "Categoría",
    feeLabel: "Tarifa única de categoría",
    firstFrom: "Primera cuota desde",
    maxInst: "máx.",
    instSuffix: "cuotas",
    enrollBtn: "Inscribirse en",
    vehiclesTitle: "Vehículos incluidos",
    examTitle: "Estructura del examen",
    minAge: "Edad mínima legal",
    years: "años",
    qCount: "Preguntas del examen",
    passMark: "Nota mínima",
    correct: "aciertos",
    timePerQ: "Tiempo por pregunta",
    seconds: "segundos",
    chaptersTitle: "Capítulos incluidos en la formación",
    chaptersDesc: "Cada capítulo incluye resumen, lección con fotos reales, audio completo y test explicado.",
    chapterLabel: "Capítulo",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [cat, locale] = await Promise.all([getCategoryBySlug(slug), getServerLocale()]);
  if (!cat) return { title: "Category" };
  const loc = localizeCategory(cat, locale);
  return { title: `${cat.code} — ${loc.title}` };
}

export default async function CategoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [user, cat, { locale, t }] = await Promise.all([
    getCurrentUser(),
    getCategoryBySlug(slug),
    getServerMessages(),
  ]);
  if (!cat) notFound();

  const [chapters, media] = await Promise.all([listChapters(cat.code), Promise.resolve(getCategoryMedia(cat.code))]);
  const copy = DETAIL_COPY[locale];
  const loc = localizeCategory(cat, locale);
  const primaryCurrency = locale === "ro" ? "RON" : "EUR";
  const secondaryCurrency = locale === "ro" ? "EUR" : "RON";
  const primaryFee = primaryCurrency === "RON" ? cat.fee_ron : cat.fee_eur;
  const secondaryFee = secondaryCurrency === "RON" ? cat.fee_ron : cat.fee_eur;
  const primaryFirst = primaryCurrency === "RON" ? cat.min_first_installment_ron : cat.min_first_installment_eur;
  const secondaryFirst = secondaryCurrency === "RON" ? cat.min_first_installment_ron : cat.min_first_installment_eur;

  return (
    <>
      <PublicHeader loggedIn={Boolean(user)} />
      <main className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <Link
          href="/categorii"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
        >
          <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
          <span>{copy.back}</span>
        </Link>

        <section className="mt-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card lg:grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative aspect-[16/10] bg-asphalt lg:aspect-auto lg:min-h-[340px]">
            <Pic src={media.src} alt={`${copy.catPrefix} ${cat.code} — ${loc.title}`} eager />
            <div className="absolute left-4 top-4 rounded-lg bg-signal px-3.5 py-1.5 font-cond text-2xl font-bold leading-none text-white shadow-card">
              {cat.code}
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <h1 className="font-cond text-3xl font-bold tracking-[-0.015em] text-asphalt sm:text-4xl">
                {copy.catPrefix} {cat.code} — {loc.title}
              </h1>
              <p className="mt-3 max-w-[65ch] text-base text-mute">{loc.description}</p>

              <div className="mt-6 rounded-xl border border-line bg-chalk p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <div className="text-xs font-medium text-mute">{copy.feeLabel}</div>
                    <div className="mt-0.5 flex items-baseline gap-2">
                      <span className="font-cond text-4xl font-bold tabular-nums text-asphalt">
                        {formatMoney(primaryFee, primaryCurrency, t.locale)}
                      </span>
                      <span className="font-mono text-xs text-mute">
                        ({formatMoney(secondaryFee, secondaryCurrency, t.locale)})
                      </span>
                    </div>
                  </div>
                  <div className="text-xs text-mute sm:text-right">
                    <div className="font-semibold text-asphalt">
                      {copy.firstFrom} {formatMoney(primaryFirst, primaryCurrency, t.locale)}
                    </div>
                    <div>
                      ({formatMoney(secondaryFirst, secondaryCurrency, t.locale)}) · {copy.maxInst}{" "}
                      {cat.max_installments} {copy.instSuffix}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/inscriere?cat=${cat.code}`}
                className="inline-flex min-h-[44px] items-center rounded-lg bg-signal px-6 py-2.5 text-sm font-semibold text-white shadow-card transition-colors hover:bg-signal-deep"
              >
                {copy.enrollBtn} {cat.code} · {formatMoney(primaryFee, primaryCurrency, t.locale)}
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-6">
            <h2 className="font-cond text-2xl font-bold text-asphalt">{copy.vehiclesTitle}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-mute">
              {loc.vehicles.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-white p-6">
            <h2 className="font-cond text-2xl font-bold text-asphalt">{copy.examTitle}</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between border-b border-line pb-1.5">
                <dt className="text-mute">{copy.minAge}</dt>
                <dd className="font-mono font-medium">
                  {cat.min_age} {copy.years}
                </dd>
              </div>
              <div className="flex justify-between border-b border-line pb-1.5">
                <dt className="text-mute">{copy.qCount}</dt>
                <dd className="font-mono font-medium">{cat.exam_question_count}</dd>
              </div>
              <div className="flex justify-between border-b border-line pb-1.5">
                <dt className="text-mute">{copy.passMark}</dt>
                <dd className="font-mono font-medium">
                  {cat.exam_pass_mark} {copy.correct}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-mute">{copy.timePerQ}</dt>
                <dd className="font-mono font-medium">
                  {cat.seconds_per_question} {copy.seconds}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-cond text-3xl font-bold text-asphalt">
            {copy.chaptersTitle} ({chapters.length})
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm text-mute">{copy.chaptersDesc}</p>
          <ol className="mt-6 space-y-3">
            {chapters.map((ch, idx) => {
              const chLoc = localizeChapter(ch, locale);
              return (
                <li key={ch.id} className="rounded-2xl border border-line bg-white p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-cond text-xl font-bold text-asphalt">
                      {copy.chapterLabel} {idx + 1} · {chLoc.title}
                    </h3>
                    <span className="font-mono text-xs text-mute">~{ch.minutes} min</span>
                  </div>
                  <p className="mt-1.5 max-w-[65ch] text-sm text-mute">{chLoc.summary}</p>
                </li>
              );
            })}
          </ol>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
