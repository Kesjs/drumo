"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  CheckCircleIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  BookOpenIcon,
  VideoCameraIcon,
  QrCodeIcon,
} from "@heroicons/react/24/outline";
import type { SeedCategory } from "@/lib/data/seed-content";
import { CATEGORY_GROUPS, getCategoryMedia, type CategoryGroupKey } from "@/lib/data/category-media";
import { formatMoney, type Currency } from "@/lib/domain/money";
import { Pic, Reveal, SplitWords, Magnetic } from "@/components/motion-kit";
import { btnPrimary, btnGhostDark, btnGhostLight } from "@/lib/ui";
import type { Locale } from "@/lib/i18n";
import { useI18n } from "./i18n-provider";

type FilterValue = "all" | CategoryGroupKey;

const SHOWCASE_COPY: Record<
  Locale,
  {
    filterAria: string;
    categoryPrefix: string;
    minAgePrefix: string;
    mostPopular: string;
    oneFeeLabel: string;
    orFromFirst: string;
    upToInstallments: string;
    coursesImmediate: string;
    timePerQ: string;
    sec: string;
    chooseCat: string;
    detailsChapters: string;
    maxInstallments: string;
    choosePrefix: string;
    perQuestion: string;
    leadNote: string;
    leadSubnote: string;
    includedSubtitle: string;
    seeStages: string;
    groups: Record<CategoryGroupKey, { label: string; desc: string }>;
  }
> = {
  ro: {
    filterAria: "Filtrează după tipul vehiculului",
    categoryPrefix: "Categoria",
    minAgePrefix: "Vârstă minimă:",
    mostPopular: "Cea mai aleasă",
    oneFeeLabel: "Taxă unică completă",
    orFromFirst: "Sau de la",
    upToInstallments: "Până la",
    coursesImmediate: "tranșe · cursurile pornesc imediat",
    timePerQ: "Timp / întrebare",
    sec: "sec",
    chooseCat: "Alege Categoria",
    detailsChapters: "Detalii și capitole",
    maxInstallments: "Max.",
    choosePrefix: "Alege",
    perQuestion: "s / întrebare",
    leadNote: "Indiferent de categoria aleasă, achiți o singură taxă — fără abonamente lunare sau pachete suplimentare.",
    leadSubnote: "Poți verifica suma exactă în RON sau EUR la înscriere, înainte de orice plată, și poți porni pregătirea cu prima tranșă în câteva minute.",
    includedSubtitle: "Plătești o singură dată pentru categoria aleasă. Cursurile se deschid imediat după prima tranșă, iar examenul supravegheat devine accesibil după achitarea integrală și promovarea evaluării globale.",
    seeStages: "Vezi toate etapele",
    groups: {
      moto: { label: "Mopede și motociclete", desc: "Categorii pe două și trei roți, de la moped ușor (AM) până la motociclete fără limită de putere (A)." },
      auto: { label: "Autoturisme și ansambluri ușoare", desc: "De la cvadricicluri (B1) la permisul standard de autoturism (B) și ansambluri cu remorcă grea (BE)." },
      camioane: { label: "Transport marfă și camioane", desc: "Categorii profesionale pentru camioane medii (C1), camioane grele (C) și ansambluri articulat/TIR (C1E, CE)." },
      autobuze: { label: "Transport persoane și autocare", desc: "Microbuze de până la 16+1 locuri (D1), autobuze de linie și autocare internaționale (D, D1E, DE)." },
    },
  },
  fr: {
    filterAria: "Filtrer par type de véhicule",
    categoryPrefix: "Catégorie",
    minAgePrefix: "Âge minimum :",
    mostPopular: "La plus choisie",
    oneFeeLabel: "Tarif unique complet",
    orFromFirst: "Ou dès",
    upToInstallments: "Jusqu'à",
    coursesImmediate: "tranches · cours débloqués immédiatement",
    timePerQ: "Temps / question",
    sec: "s",
    chooseCat: "Choisir la catégorie",
    detailsChapters: "Détails et chapitres",
    maxInstallments: "Max.",
    choosePrefix: "Choisir",
    perQuestion: "s / question",
    leadNote: "Quelle que soit la catégorie choisie, vous réglez un tarif unique — sans abonnement mensuel ni pack caché.",
    leadSubnote: "Vérifiez le montant exact en EUR ou RON avant tout paiement et démarrez votre formation dès la première tranche en quelques minutes.",
    includedSubtitle: "Vous payez une seule fois pour la catégorie choisie. Les cours s'ouvrent dès la première tranche, et l'examen surveillé se débloque après règlement intégral et réussite à l'évaluation.",
    seeStages: "Voir toutes les étapes",
    groups: {
      moto: { label: "Cyclomoteurs et motos", desc: "Catégories à deux et trois roues, du cyclomoteur léger (AM) aux motos sans limite de puissance (A)." },
      auto: { label: "Voitures et attelages légers", desc: "Des quadricycles (B1) au permis voiture standard (B) et aux ensembles avec remorque lourde (BE)." },
      camioane: { label: "Transport de marchandises et poids lourds", desc: "Catégories professionnelles pour porteurs moyens (C1), poids lourds (C) et ensembles articulés/TIR (C1E, CE)." },
      autobuze: { label: "Transport de voyageurs et autocars", desc: "Minibus jusqu'à 16+1 places (D1), autobus urbains et autocars internationaux (D, D1E, DE)." },
    },
  },
  en: {
    filterAria: "Filter by vehicle type",
    categoryPrefix: "Category",
    minAgePrefix: "Minimum age:",
    mostPopular: "Most popular",
    oneFeeLabel: "Complete single fee",
    orFromFirst: "Or from",
    upToInstallments: "Up to",
    coursesImmediate: "installments · courses unlock immediately",
    timePerQ: "Time / question",
    sec: "sec",
    chooseCat: "Choose Category",
    detailsChapters: "Details & chapters",
    maxInstallments: "Max.",
    choosePrefix: "Choose",
    perQuestion: "s / question",
    leadNote: "Whichever category you pick, you pay one single fee — no monthly subscriptions or hidden add-ons.",
    leadSubnote: "Review the exact EUR or RON total before paying and start studying with your first installment in minutes.",
    includedSubtitle: "Pay once for your chosen category. Courses unlock immediately after the first installment, and the proctored exam unlocks once paid in full and global readiness is passed.",
    seeStages: "See all steps",
    groups: {
      moto: { label: "Mopeds & Motorcycles", desc: "Two- and three-wheel categories, from light mopeds (AM) to unlimited-power motorcycles (A)." },
      auto: { label: "Passenger Cars & Light Trailers", desc: "From quadricycles (B1) to standard passenger cars (B) and heavy-trailer combinations (BE)." },
      camioane: { label: "Freight & Heavy Trucks", desc: "Professional categories for medium trucks (C1), heavy lorries (C), and articulated TIR combinations (C1E, CE)." },
      autobuze: { label: "Passenger Coaches & Buses", desc: "Minibuses up to 16+1 seats (D1), city buses, and international coaches (D, D1E, DE)." },
    },
  },
  es: {
    filterAria: "Filtrar por tipo de vehículo",
    categoryPrefix: "Categoría",
    minAgePrefix: "Edad mínima:",
    mostPopular: "Más elegida",
    oneFeeLabel: "Tarifa única completa",
    orFromFirst: "O desde",
    upToInstallments: "Hasta",
    coursesImmediate: "cuotas · cursos activos de inmediato",
    timePerQ: "Tiempo / pregunta",
    sec: "seg",
    chooseCat: "Elegir Categoría",
    detailsChapters: "Detalles y capítulos",
    maxInstallments: "Máx.",
    choosePrefix: "Elegir",
    perQuestion: "s / pregunta",
    leadNote: "Elijas la categoría que elijas, pagas una sola tarifa — sin suscripciones mensuales ni paquetes ocultos.",
    leadSubnote: "Comprueba el importe exacto en EUR o RON antes de pagar y comienza tu preparación con la primera cuota en minutos.",
    includedSubtitle: "Pagas una sola vez por tu categoría. Los capítulos se abren tras la primera cuota y el examen supervisado queda disponible al completar el pago y superar la evaluación.",
    seeStages: "Ver todas las etapas",
    groups: {
      moto: { label: "Ciclomotores y motocicletas", desc: "Categorías de dos y tres ruedas, desde ciclomotor ligero (AM) hasta motocicletas sin límite de potencia (A)." },
      auto: { label: "Turismos y remolques ligeros", desc: "Desde cuadriciclos (B1) hasta permiso estándar de turismo (B) y conjuntos con remolque pesado (BE)." },
      camioane: { label: "Transporte de mercancías y camiones", desc: "Categorías profesionales para camiones medios (C1), pesados (C) y conjuntos articulados/TIR (C1E, CE)." },
      autobuze: { label: "Transporte de viajeros y autocares", desc: "Microbuses de hasta 16+1 plazas (D1), autobuses urbanos y autocares internacionales (D, D1E, DE)." },
    },
  },
};

function priceParts(c: SeedCategory, currency: Currency) {
  const total = currency === "RON" ? c.fee_ron : c.fee_eur;
  const first = currency === "RON" ? c.min_first_installment_ron : c.min_first_installment_eur;
  const secondary = currency === "RON" ? formatMoney(c.fee_eur, "EUR") : formatMoney(c.fee_ron, "RON");
  return {
    totalFormatted: formatMoney(total, currency),
    firstFormatted: formatMoney(first, currency),
    secondaryFormatted: secondary,
  };
}

function cleanCategoryTitle(nameRo: string) {
  return nameRo.replace(/^Categoria [A-Z0-9]+ — /, "");
}

export function CategoriesShowcase({ categories }: { categories: SeedCategory[] }) {
  const { t, locale } = useI18n();
  const c = t.categoriesPage;
  const x = SHOWCASE_COPY[locale];
  const [filter, setFilter] = useState<FilterValue>("all");
  const [currency, setCurrency] = useState<Currency>("RON");

  const catB = categories.find((c) => c.code === "B");
  const catBPrices = catB ? priceParts(catB, currency) : null;

  const filtered = categories.filter((c) => {
    if (filter === "all") return true;
    return getCategoryMedia(c.code).group === filter;
  });

  const spotlight = (filter === "all" || filter === "auto") && catB ? catB : null;

  const groupedToRender = CATEGORY_GROUPS.map((grp) => ({
    ...grp,
    items: filtered.filter((c) => getCategoryMedia(c.code).group === grp.key && c.code !== spotlight?.code),
  })).filter((g) => g.items.length > 0);

  const countFor = (key: FilterValue) =>
    key === "all"
      ? categories.length
      : categories.filter((c) => getCategoryMedia(c.code).group === key).length;

  const minPriceFor = (groups: CategoryGroupKey[]) => {
    const matches = categories.filter((c) => groups.includes(getCategoryMedia(c.code).group));
    if (matches.length === 0) return "";
    const minVal = Math.min(...matches.map((c) => (currency === "RON" ? c.fee_ron : c.fee_eur)));
    return `${c.from} ${formatMoney(minVal, currency)}`;
  };

  const includedPerFee = [
    { Icon: BookOpenIcon, t: c.included[0] ?? "" },
    { Icon: ShieldCheckIcon, t: c.included[1] ?? "" },
    { Icon: VideoCameraIcon, t: c.included[2] ?? "" },
    { Icon: QrCodeIcon, t: c.included[3] ?? "" },
  ];

  return (
    <>
      {/* Full-bleed photographic Hero */}
      <section className="relative isolate flex min-h-[68svh] items-end overflow-hidden bg-asphalt text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Pic
            src="/media/nadlac-frontiera.webp"
            alt="Autostrada Nădlac cu benzi separate pentru autoturisme, autobuze și camioane"
            eager
            className="object-[50%_45%]"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-asphalt/55" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-asphalt via-asphalt/45 to-asphalt/60"
        />

        <div className="mx-auto w-full max-w-6xl px-5 pb-12 pt-28 sm:pb-16">
          <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <h1 className="max-w-[18ch] font-cond text-4xl font-bold leading-[1.04] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
                <SplitWords key={locale} text={c.heroTitle} />
              </h1>
              <p className="mt-4 max-w-[54ch] text-base text-white/90 sm:text-lg">
                {c.heroSubtitle}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Magnetic>
                  <Link href="/inscriere?cat=B" className={btnPrimary}>
                    {c.startWithB} · {catBPrices ? catBPrices.totalFormatted : "6.250 lei"}
                  </Link>
                </Magnetic>
                <a href="#lista-categorii" className={btnGhostDark}>
                  <span>{c.compareAll}</span>
                  <ArrowDownIcon className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 divide-y divide-white/15 rounded-xl border border-white/20 bg-asphalt/90 p-4 sm:grid-cols-3 sm:gap-3 sm:divide-x sm:divide-y-0">
              <div className="pb-3 sm:pb-0 sm:pr-3">
                <div className="font-mono text-xs text-white/70">{c.twoWheels}</div>
                <div className="mt-1 font-cond text-2xl font-bold tabular-nums text-white">
                  {minPriceFor(["moto"])}
                </div>
                <div className="mt-0.5 text-xs text-white/75">AM · A1 · A2 · A</div>
              </div>
              <div className="py-3 sm:px-3 sm:py-0">
                <div className="font-mono text-xs text-white/70">{c.cars}</div>
                <div className="mt-1 font-cond text-2xl font-bold tabular-nums text-signal">
                  {minPriceFor(["auto"])}
                </div>
                <div className="mt-0.5 text-xs text-white/75">B1 · B · BE</div>
              </div>
              <div className="pt-3 sm:pl-3 sm:pt-0">
                <div className="font-mono text-xs text-white/70">{c.heavy}</div>
                <div className="mt-1 font-cond text-2xl font-bold tabular-nums text-white">
                  {minPriceFor(["camioane", "autobuze"])}
                </div>
                <div className="mt-0.5 text-xs text-white/75">C1 · C · CE · D1 · D · DE</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & currency switcher bar */}
      <div id="lista-categorii" className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={x.filterAria}>
            {(
              [
                ["all", `${c.filters.all} (${countFor("all")})`],
                ["moto", `${c.filters.moto} (${countFor("moto")})`],
                ["auto", `${c.filters.cars} (${countFor("auto")})`],
                ["camioane", `${c.filters.trucks} (${countFor("camioane")})`],
                ["autobuze", `${c.filters.buses} (${countFor("autobuze")})`],
              ] as Array<[FilterValue, string]>
            ).map(([key, label]) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  aria-pressed={active}
                  className={`inline-flex min-h-[44px] items-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-asphalt text-chalk"
                      : "border border-line bg-chalk text-asphalt hover:border-asphalt hover:bg-white"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex items-center rounded-lg border border-line bg-chalk p-1"
            role="group"
            aria-label={c.currencyToggle}
          >
            {(["RON", "EUR"] as Currency[]).map((cur) => {
              const active = currency === cur;
              return (
                <button
                  key={cur}
                  type="button"
                  onClick={() => setCurrency(cur)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    active ? "bg-asphalt text-chalk" : "text-mute hover:text-asphalt"
                  }`}
                >
                  {cur === "RON" ? "RON (lei)" : "EUR (€)"}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main catalog showcase */}
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
        {/* Featured spotlight for Category B */}
        {spotlight && catBPrices && (
          <Reveal>
            <article className="mb-16 overflow-hidden rounded-xl border border-line bg-white lg:grid lg:grid-cols-[1.1fr_0.9fr]">
              <div className="relative aspect-[16/10] bg-asphalt lg:aspect-auto lg:min-h-[380px]">
                <Pic src={getCategoryMedia(spotlight.code).src} alt={getCategoryMedia(spotlight.code).alt_ro} eager />
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-md bg-asphalt/90 px-3.5 py-1.5 text-white">
                  <span className="font-cond text-2xl font-bold leading-none">{x.categoryPrefix} {spotlight.code}</span>
                </div>
                <div className="absolute bottom-4 right-4 rounded-md bg-asphalt/90 px-3 py-1 font-mono text-xs text-white">
                  {x.minAgePrefix} {spotlight.min_age} {c.yearsSuffix}
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-cond text-3xl font-bold tracking-[-0.015em] text-asphalt sm:text-4xl">
                      {cleanCategoryTitle(spotlight.name_ro)}
                    </h2>
                    <span className="inline-flex items-center rounded-md bg-sign/10 px-2.5 py-1 text-xs font-semibold text-sign">
                      {x.mostPopular}
                    </span>
                  </div>
                  <p className="mt-3 text-base text-mute">{spotlight.description_ro}</p>

                  {/* Highlighted pricing plate */}
                  <div className="mt-6 rounded-xl border border-line bg-chalk p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <div>
                        <div className="text-xs font-medium text-mute">{x.oneFeeLabel}</div>
                        <div className="mt-0.5 flex items-baseline gap-2.5">
                          <span className="font-cond text-4xl font-bold tabular-nums text-asphalt">
                            {catBPrices.totalFormatted}
                          </span>
                          <span className="font-mono text-xs text-mute">({catBPrices.secondaryFormatted})</span>
                        </div>
                      </div>
                      <div className="sm:text-right">
                        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-ok">
                          <CreditCardIcon className="h-4 w-4" aria-hidden="true" />
                          <span>{x.orFromFirst} {catBPrices.firstFormatted} / {t.signupPage.firstInstallment}</span>
                        </div>
                        <div className="mt-0.5 text-xs text-mute">
                          {x.upToInstallments} {spotlight.max_installments} {x.coursesImmediate}
                        </div>
                      </div>
                    </div>
                  </div>

                  <dl className="mt-5 grid grid-cols-3 divide-x divide-line border-y border-line py-3 text-sm">
                    <div className="pr-3">
                      <dt className="text-xs text-mute">{c.examLabel}</dt>
                      <dd className="font-mono font-semibold text-asphalt">
                        {spotlight.exam_question_count} {c.questionsSuffix}
                      </dd>
                    </div>
                    <div className="px-3">
                      <dt className="text-xs text-mute">{c.passMarkLabel}</dt>
                      <dd className="font-mono font-semibold text-asphalt">
                        {spotlight.exam_pass_mark}/{spotlight.exam_question_count}
                      </dd>
                    </div>
                    <div className="pl-3">
                      <dt className="text-xs text-mute">{x.timePerQ}</dt>
                      <dd className="font-mono font-semibold text-asphalt">{spotlight.seconds_per_question} {x.sec}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href={`/inscriere?cat=${spotlight.code}`} className={btnPrimary}>
                    {x.chooseCat} {spotlight.code} · {catBPrices.totalFormatted}
                  </Link>
                  <Link href={`/categorii/${spotlight.slug}`} className={btnGhostLight}>
                    {x.detailsChapters}
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Categorised photo + pricing showcase */}
        <div className="space-y-16">
          {groupedToRender.map((group) => (
            <section key={group.key} aria-labelledby={`heading-${group.key}`}>
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
                <div>
                  <h2
                    id={`heading-${group.key}`}
                    className="font-cond text-3xl font-bold tracking-[-0.015em] text-asphalt sm:text-4xl"
                  >
                    {x.groups[group.key].label}
                  </h2>
                  <p className="mt-1.5 max-w-[60ch] text-sm text-mute sm:text-base">{x.groups[group.key].desc}</p>
                </div>
              </div>

              <div className="mt-8 grid gap-7 md:grid-cols-2">
                {group.items.map((item, idx) => {
                  const media = getCategoryMedia(item.code);
                  const prices = priceParts(item, currency);
                  return (
                    <Reveal key={item.id} delay={idx * 0.04}>
                      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white">
                        {/* Real vehicle photo */}
                        <div className="relative aspect-[16/10] overflow-hidden bg-asphalt">
                          <Pic
                            src={media.src}
                            alt={media.alt_ro}
                            className="transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          />
                          <div className="absolute left-3.5 top-3.5 rounded-md bg-asphalt/90 px-3 py-1 font-cond text-2xl font-bold leading-none text-white">
                            {item.code}
                          </div>
                          <div className="absolute bottom-3.5 right-3.5 rounded-md bg-asphalt/90 px-2.5 py-1 font-mono text-xs text-white">
                            {item.min_age}+ {c.yearsSuffix}
                          </div>
                        </div>

                        {/* Content & price highlight */}
                        <div className="flex flex-1 flex-col justify-between p-6">
                          <div>
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <h3 className="font-cond text-2xl font-bold leading-tight text-asphalt">
                                  {cleanCategoryTitle(item.name_ro)}
                                </h3>
                                <p className="mt-1.5 text-sm text-mute">{item.short_ro}</p>
                              </div>
                              <div className="shrink-0 text-right">
                                <div className="font-cond text-3xl font-bold leading-none tabular-nums text-asphalt">
                                  {prices.totalFormatted}
                                </div>
                                <div className="mt-1 font-mono text-xs text-mute">({prices.secondaryFormatted})</div>
                              </div>
                            </div>

                            {/* Installment callout */}
                            <div className="mt-4 flex items-center justify-between rounded-lg bg-chalk px-3.5 py-2.5 text-xs">
                              <span className="font-semibold text-asphalt">
                                {c.firstInstallment} {prices.firstFormatted}
                              </span>
                              <span className="font-mono text-mute">{x.maxInstallments} {item.max_installments}</span>
                            </div>

                            {/* Specs row */}
                            <dl className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-y border-line py-3 text-xs text-mute">
                              <div>
                                <dt className="sr-only">{c.examLabel}</dt>
                                <dd className="font-medium text-asphalt">{item.exam_question_count} {c.questionsSuffix}</dd>
                              </div>
                              <span aria-hidden="true" className="text-line">
                                ·
                              </span>
                              <div>
                                <dt className="sr-only">{c.passMarkLabel}</dt>
                                <dd>
                                  {c.passMarkLabel} <strong className="text-asphalt">{item.exam_pass_mark}/{item.exam_question_count}</strong>
                                </dd>
                              </div>
                              <span aria-hidden="true" className="text-line">
                                ·
                              </span>
                              <div>
                                <dt className="sr-only">{x.timePerQ}</dt>
                                <dd>{item.seconds_per_question}{x.perQuestion}</dd>
                              </div>
                            </dl>
                          </div>

                          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                            <Link
                              href={`/categorii/${item.slug}`}
                              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
                            >
                              <span>{x.detailsChapters}</span>
                              <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
                            </Link>
                            <Link
                              href={`/inscriere?cat=${item.code}`}
                              className="inline-flex min-h-[44px] items-center rounded border-2 border-asphalt bg-signal px-4 py-2 text-sm font-semibold text-asphalt transition-colors hover:bg-[#e0a900]"
                            >
                              {x.choosePrefix} {item.code} · {prices.totalFormatted}
                            </Link>
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Transitional lead note before inclusion block */}
        <div className="mt-16 border-t border-line pt-10">
          <p className="max-w-[65ch] text-base font-medium text-asphalt sm:text-lg">
            {x.leadNote}
          </p>
          <p className="mt-2 max-w-[65ch] text-sm text-mute sm:text-base">
            {x.leadSubnote}
          </p>
        </div>

        {/* Bottom value & payment inclusion band */}
        <section className="mt-8 rounded-xl border border-line bg-white p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <h2 className="font-cond text-3xl font-bold tracking-[-0.015em] text-asphalt">
                {c.includedTitle}
              </h2>
              <p className="mt-3 max-w-[52ch] text-sm text-mute sm:text-base">
                {x.includedSubtitle}
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link href="/inscriere" className={btnPrimary}>
                  {t.nav.startSignup}
                </Link>
                <Link
                  href="/cum-functioneaza"
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
                >
                  <span>{x.seeStages}</span>
                  <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <ul className="divide-y divide-line border-y border-line">
              {includedPerFee.map(({ Icon, t }) => (
                <li key={t} className="flex items-center gap-3.5 py-3.5 text-sm font-medium text-asphalt">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-chalk text-asphalt">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex-1">{t}</span>
                  <CheckCircleIcon className="h-5 w-5 shrink-0 text-ok" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
