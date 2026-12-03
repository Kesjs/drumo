"use client";

import { useEffect, useState } from "react";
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
import { getCategoryMedia, type CategoryGroupKey } from "@/lib/data/category-media";
import { localizeCategory } from "@/lib/data/category-i18n";
import { formatMoney, type Currency } from "@/lib/domain/money";
import { Pic, Reveal, SplitWords } from "@/components/motion-kit";
import { btnPrimary, btnGhostDark } from "@/lib/ui";
import type { Locale } from "@/lib/i18n";
import { useI18n } from "./i18n-provider";

const FAMILIES: Array<{
  key: CategoryGroupKey;
  defaultCode: string;
  codes: string[];
  image: string;
}> = [
  { key: "moto", defaultCode: "A", codes: ["AM", "A1", "A2", "A"], image: "/media/cat-a.jpg" },
  { key: "auto", defaultCode: "B", codes: ["B1", "B", "BE"], image: "/media/cat-b.jpg" },
  { key: "camioane", defaultCode: "C", codes: ["C1", "C1E", "C", "CE"], image: "/media/cat-c.jpg" },
  { key: "autobuze", defaultCode: "D", codes: ["D1", "D1E", "D", "DE"], image: "/media/cat-d.jpg" },
];

const SHOWCASE_COPY: Record<
  Locale,
  {
    familyBadge: Record<CategoryGroupKey, string>;
    familyTitle: Record<CategoryGroupKey, string>;
    familyDesc: Record<CategoryGroupKey, string>;
    subcatLabel: string;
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
    includedSubtitle: string;
    seeStages: string;
    includedLabel: string;
  }
> = {
  ro: {
    familyBadge: {
      moto: "Categoria A",
      auto: "Categoria B",
      camioane: "Categoria C",
      autobuze: "Categoria D",
    },
    familyTitle: {
      moto: "Mopede și motociclete (AM, A1, A2, A)",
      auto: "Autoturisme și remorci (B1, B, BE)",
      camioane: "Camioane și transport marfă (C1, C1E, C, CE)",
      autobuze: "Microbuze și autocare (D1, D1E, D, DE)",
    },
    familyDesc: {
      moto: "De la mopede ușoare la motociclete fără limită de putere.",
      auto: "De la cvadricicluri la autoturisme standard și remorci grele.",
      camioane: "Camioane medii, camioane grele și ansambluri articulate TIR.",
      autobuze: "Transport persoane cu microbuze, autobuze urbane și autocare.",
    },
    subcatLabel: "Subcategorii incluse",
    minAgePrefix: "Vârstă minimă:",
    mostPopular: "Cea mai aleasă",
    oneFeeLabel: "Taxă unică completă",
    orFromFirst: "Sau de la",
    upToInstallments: "Până la",
    coursesImmediate: "tranșe · cursuri imediate",
    timePerQ: "Timp / întrebare",
    sec: "sec",
    chooseCat: "Alege",
    detailsChapters: "Detalii, întrebări și capitole",
    includedSubtitle:
      "Plătești o singură dată pentru categoria aleasă. Cursurile se deschid imediat după prima tranșă, iar examenul după plata integrală.",
    seeStages: "Vezi cum funcționează",
    includedLabel: "Vehicule încadrate:",
  },
  fr: {
    familyBadge: {
      moto: "Catégorie A",
      auto: "Catégorie B",
      camioane: "Catégorie C",
      autobuze: "Catégorie D",
    },
    familyTitle: {
      moto: "Cyclomoteurs et motos (AM, A1, A2, A)",
      auto: "Voitures et remorques (B1, B, BE)",
      camioane: "Camions et poids lourds (C1, C1E, C, CE)",
      autobuze: "Minibus et autocars (D1, D1E, D, DE)",
    },
    familyDesc: {
      moto: "Des cyclomoteurs de ville aux motos toutes cylindrées.",
      auto: "Des quadricycles légers aux voitures particulières et attelages.",
      camioane: "Porteurs moyens, poids lourds et ensembles articulés.",
      autobuze: "Transport de voyageurs en minibus, autobus et autocar.",
    },
    subcatLabel: "Sous-catégories",
    minAgePrefix: "Âge min. :",
    mostPopular: "La plus demandée",
    oneFeeLabel: "Tarif unique complet",
    orFromFirst: "Ou dès",
    upToInstallments: "Jusqu'à",
    coursesImmediate: "tranches · cours immédiats",
    timePerQ: "Temps / question",
    sec: "s",
    chooseCat: "Choisir",
    detailsChapters: "Détails, questions et chapitres",
    includedSubtitle:
      "Un tarif unique par catégorie, sans abonnement. Les cours démarrent dès le 1er versement.",
    seeStages: "Voir comment ça marche",
    includedLabel: "Véhicules couverts :",
  },
  en: {
    familyBadge: {
      moto: "Category A",
      auto: "Category B",
      camioane: "Category C",
      autobuze: "Category D",
    },
    familyTitle: {
      moto: "Mopeds & Motorcycles (AM, A1, A2, A)",
      auto: "Cars & Light Trailers (B1, B, BE)",
      camioane: "Trucks & Freight (C1, C1E, C, CE)",
      autobuze: "Buses & Coaches (D1, D1E, D, DE)",
    },
    familyDesc: {
      moto: "From light mopeds to unrestricted motorcycles.",
      auto: "From quadricycles to standard passenger cars and trailers.",
      camioane: "Medium lorries, heavy trucks and articulated combinations.",
      autobuze: "Passenger transport with minibuses, city buses and coaches.",
    },
    subcatLabel: "Subcategories",
    minAgePrefix: "Min. age:",
    mostPopular: "Most popular",
    oneFeeLabel: "Single complete fee",
    orFromFirst: "Or from",
    upToInstallments: "Up to",
    coursesImmediate: "installments · instant access",
    timePerQ: "Time / question",
    sec: "sec",
    chooseCat: "Choose",
    detailsChapters: "Details, questions & chapters",
    includedSubtitle:
      "Pay once per category with zero monthly subscription. Courses unlock on your first installment.",
    seeStages: "See how it works",
    includedLabel: "Vehicles included:",
  },
  es: {
    familyBadge: {
      moto: "Categoría A",
      auto: "Categoría B",
      camioane: "Categoría C",
      autobuze: "Categoría D",
    },
    familyTitle: {
      moto: "Ciclomotores y motos (AM, A1, A2, A)",
      auto: "Turismos y remolques (B1, B, BE)",
      camioane: "Camiones y mercancías (C1, C1E, C, CE)",
      autobuze: "Microbuses y autocares (D1, D1E, D, DE)",
    },
    familyDesc: {
      moto: "Desde ciclomotores urbanos hasta motocicletas sin límite.",
      auto: "Desde cuadriciclos hasta turismos y conjuntos con remolque.",
      camioane: "Camiones medios, pesados y conjuntos articulados TIR.",
      autobuze: "Transporte de viajeros en microbús, autobús y autocar.",
    },
    subcatLabel: "Subcategorías",
    minAgePrefix: "Edad mín.:",
    mostPopular: "Más elegida",
    oneFeeLabel: "Tarifa única completa",
    orFromFirst: "O desde",
    upToInstallments: "Hasta",
    coursesImmediate: "cuotas · acceso inmediato",
    timePerQ: "Tiempo / pregunta",
    sec: "s",
    chooseCat: "Elegir",
    detailsChapters: "Detalles, preguntas y capítulos",
    includedSubtitle:
      "Pagas una sola vez por tu categoría, sin suscripción mensual. Los cursos se abren desde la primera cuota.",
    seeStages: "Ver cómo funciona",
    includedLabel: "Vehículos incluidos:",
  },
};

function priceParts(c: SeedCategory, currency: Currency, intlLocale: string) {
  const total = currency === "RON" ? c.fee_ron : c.fee_eur;
  const first = currency === "RON" ? c.min_first_installment_ron : c.min_first_installment_eur;
  const secondary =
    currency === "RON"
      ? formatMoney(c.fee_eur, "EUR", intlLocale)
      : formatMoney(c.fee_ron, "RON", intlLocale);
  return {
    totalFormatted: formatMoney(total, currency, intlLocale),
    firstFormatted: formatMoney(first, currency, intlLocale),
    secondaryFormatted: secondary,
  };
}

export function CategoriesShowcase({ categories }: { categories: SeedCategory[] }) {
  const { t, locale } = useI18n();
  const c = t.categoriesPage;
  const x = SHOWCASE_COPY[locale];
  const [currency, setCurrency] = useState<Currency>(locale === "ro" ? "RON" : "EUR");
  const [selectedByFamily, setSelectedByFamily] = useState<Record<CategoryGroupKey, string>>({
    moto: "A",
    auto: "B",
    camioane: "C",
    autobuze: "D",
  });

  useEffect(() => {
    setCurrency(locale === "ro" ? "RON" : "EUR");
  }, [locale]);

  const catB = categories.find((cat) => cat.code === "B");
  const catBPrices = catB ? priceParts(catB, currency, t.locale) : null;

  const minPriceFor = (groups: CategoryGroupKey[]) => {
    const matches = categories.filter((cat) => groups.includes(getCategoryMedia(cat.code).group));
    if (matches.length === 0) return "";
    const minVal = Math.min(...matches.map((cat) => (currency === "RON" ? cat.fee_ron : cat.fee_eur)));
    return `${c.from} ${formatMoney(minVal, currency, t.locale)}`;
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
      <section className="relative isolate flex min-h-[62svh] items-end overflow-hidden bg-asphalt text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Pic src="/media/nadlac-frontiera.webp" alt="" eager className="object-[50%_45%]" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#0b1630]/60" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-asphalt via-asphalt/50 to-asphalt/60"
        />

        <div className="mx-auto w-full max-w-6xl px-5 pb-12 pt-28 sm:pb-16">
          <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h1 className="max-w-[18ch] font-cond text-4xl font-bold leading-[1.04] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
                <SplitWords key={locale} text={c.heroTitle} />
              </h1>
              <p className="mt-4 max-w-[50ch] text-base text-white/90 sm:text-lg">{c.heroSubtitle}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/inscriere?cat=B" className={btnPrimary}>
                  {c.startWithB} · {catBPrices ? catBPrices.totalFormatted : "1 100 €"}
                </Link>
                <a href="#lista-categorii" className={btnGhostDark}>
                  <span>{c.compareAll}</span>
                  <ArrowDownIcon className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 divide-y divide-white/15 rounded-2xl border border-white/20 bg-asphalt/90 p-5 backdrop-blur-sm sm:grid-cols-3 sm:gap-3 sm:divide-x sm:divide-y-0">
              <div className="pb-3 sm:pb-0 sm:pr-3">
                <div className="font-mono text-xs text-white/70">{c.twoWheels}</div>
                <div className="mt-1 font-cond text-2xl font-bold tabular-nums text-white">
                  {minPriceFor(["moto"])}
                </div>
                <div className="mt-0.5 text-xs text-white/75">AM · A1 · A2 · A</div>
              </div>
              <div className="py-3 sm:px-3 sm:py-0">
                <div className="font-mono text-xs text-white/70">{c.cars}</div>
                <div className="mt-1 font-cond text-2xl font-bold tabular-nums text-signal-light">
                  {minPriceFor(["auto"])}
                </div>
                <div className="mt-0.5 text-xs text-white/75">B1 · B · BE</div>
              </div>
              <div className="pt-3 sm:pl-3 sm:pt-0">
                <div className="font-mono text-xs text-white/70">{c.heavy}</div>
                <div className="mt-1 font-cond text-2xl font-bold tabular-nums text-white">
                  {minPriceFor(["camioane", "autobuze"])}
                </div>
                <div className="mt-0.5 text-xs text-white/75">C1–CE · D1–DE</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Currency switcher bar */}
      <div id="lista-categorii" className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <div className="flex flex-wrap items-center gap-2">
            {FAMILIES.map((fam) => (
              <a
                key={fam.key}
                href={`#famille-${fam.key}`}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-line bg-chalk px-3.5 py-1.5 text-sm font-semibold text-asphalt transition-colors hover:border-signal hover:bg-white"
              >
                {x.familyBadge[fam.key]}
              </a>
            ))}
          </div>

          <div
            className="inline-flex items-center rounded-lg border border-line bg-chalk p-1"
            role="group"
            aria-label={c.currencyToggle}
          >
            {(["EUR", "RON"] as Currency[]).map((cur) => {
              const active = currency === cur;
              return (
                <button
                  key={cur}
                  type="button"
                  onClick={() => setCurrency(cur)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    active ? "bg-signal text-white" : "text-mute hover:text-asphalt"
                  }`}
                >
                  {cur === "RON" ? "RON (lei)" : "EUR (€)"}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4 grouped main category cards (A, B, C, D) with representative image + subcategory selector */}
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          {FAMILIES.map((fam, idx) => {
            const famItems = fam.codes
              .map((code) => categories.find((cat) => cat.code === code))
              .filter((cat): cat is SeedCategory => Boolean(cat));
            if (famItems.length === 0) return null;

            const activeCode = selectedByFamily[fam.key] ?? fam.defaultCode;
            const current = famItems.find((cat) => cat.code === activeCode) ?? famItems[0];
            const localized = localizeCategory(current, locale);
            const prices = priceParts(current, currency, t.locale);

            return (
              <Reveal key={fam.key} delay={idx * 0.05}>
                <article
                  id={`famille-${fam.key}`}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card"
                >
                  {/* Representative category image */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-asphalt">
                    <Pic src={fam.image} alt={x.familyTitle[fam.key]} className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-asphalt/80 via-asphalt/20 to-transparent" />
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="rounded-lg bg-signal px-3.5 py-1.5 font-cond text-xl font-bold leading-none text-white shadow-card">
                        {x.familyBadge[fam.key]}
                      </span>
                      {fam.key === "auto" ? (
                        <span className="rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-asphalt">
                          {x.mostPopular}
                        </span>
                      ) : null}
                    </div>
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3 text-white">
                      <div>
                        <h2 className="font-cond text-2xl font-bold leading-tight sm:text-3xl">
                          {x.familyTitle[fam.key]}
                        </h2>
                        <p className="mt-0.5 text-xs text-white/85 sm:text-sm">{x.familyDesc[fam.key]}</p>
                      </div>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      {/* Subcategory switcher pills */}
                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-wide text-mute">
                          {x.subcatLabel}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {famItems.map((sub) => {
                            const selected = sub.code === current.code;
                            return (
                              <button
                                key={sub.code}
                                type="button"
                                onClick={() =>
                                  setSelectedByFamily((prev) => ({ ...prev, [fam.key]: sub.code }))
                                }
                                aria-pressed={selected}
                                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 font-mono text-sm font-bold transition-colors ${
                                  selected
                                    ? "bg-asphalt text-white"
                                    : "border border-line bg-chalk text-asphalt hover:border-signal"
                                }`}
                              >
                                {sub.code}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Selected subcategory explanation */}
                      <div className="mt-5 border-t border-line pt-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-cond text-2xl font-bold text-asphalt">
                              {current.code} — {localized.title}
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-mute">{localized.description}</p>
                          </div>
                        </div>

                        {/* Vehicles list */}
                        <ul className="mt-3 space-y-1 text-xs text-asphalt">
                          {localized.vehicles.map((v) => (
                            <li key={v} className="flex items-start gap-2">
                              <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-ok" aria-hidden="true" />
                              <span>{v}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Price plate */}
                        <div className="mt-5 rounded-xl border border-line bg-chalk p-4">
                          <div className="flex flex-wrap items-baseline justify-between gap-3">
                            <div>
                              <div className="text-xs font-medium text-mute">{x.oneFeeLabel}</div>
                              <div className="mt-0.5 flex items-baseline gap-2">
                                <span className="font-cond text-3xl font-bold tabular-nums text-asphalt sm:text-4xl">
                                  {prices.totalFormatted}
                                </span>
                                <span className="font-mono text-xs text-mute">({prices.secondaryFormatted})</span>
                              </div>
                            </div>
                            <div className="sm:text-right">
                              <div className="inline-flex items-center gap-1 text-xs font-semibold text-ok">
                                <CreditCardIcon className="h-4 w-4" aria-hidden="true" />
                                <span>
                                  {x.orFromFirst} {prices.firstFormatted}
                                </span>
                              </div>
                              <div className="mt-0.5 text-xs text-mute">
                                {x.upToInstallments} {current.max_installments} {x.coursesImmediate}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Specs row */}
                        <dl className="mt-4 grid grid-cols-3 divide-x divide-line border-y border-line py-2.5 text-xs">
                          <div className="pr-2">
                            <dt className="text-mute">{c.examLabel}</dt>
                            <dd className="mt-0.5 font-mono font-semibold text-asphalt">
                              {current.exam_question_count} {c.questionsSuffix}
                            </dd>
                          </div>
                          <div className="px-2">
                            <dt className="text-mute">{c.passMarkLabel}</dt>
                            <dd className="mt-0.5 font-mono font-semibold text-asphalt">
                              {current.exam_pass_mark}/{current.exam_question_count}
                            </dd>
                          </div>
                          <div className="pl-2">
                            <dt className="text-mute">{x.minAgePrefix}</dt>
                            <dd className="mt-0.5 font-mono font-semibold text-asphalt">
                              {current.min_age} {c.yearsSuffix}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href={`/categorii/${current.slug}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
                      >
                        <span>{x.detailsChapters}</span>
                        <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href={`/inscriere?cat=${current.code}`}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-signal px-5 py-2.5 text-sm font-semibold text-white shadow-card transition-colors hover:bg-signal-deep"
                      >
                        {x.chooseCat} {current.code} · {prices.totalFormatted}
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom inclusion band */}
        <section className="mt-16 rounded-2xl border border-line bg-white p-8 shadow-card sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <h2 className="font-cond text-3xl font-bold tracking-[-0.015em] text-asphalt">{c.includedTitle}</h2>
              <p className="mt-3 max-w-[52ch] text-sm text-mute sm:text-base">{x.includedSubtitle}</p>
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
              {includedPerFee.map(({ Icon, t: itemText }) => (
                <li key={itemText} className="flex items-center gap-3.5 py-3.5 text-sm font-medium text-asphalt">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-chalk text-signal">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex-1">{itemText}</span>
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
