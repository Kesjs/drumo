import Link from "next/link";
import {
  ArrowUpRightIcon,
  BanknotesIcon,
  BookOpenIcon,
  CheckBadgeIcon,
  ChevronDownIcon,
  LockClosedIcon,
  ScaleIcon,
} from "@heroicons/react/24/outline";
import { PublicHeader, PublicFooter } from "@/components/site-chrome";
import { PageHero } from "@/components/page-hero";
import { getCurrentUser } from "@/lib/data/store";
import { getServerMessages } from "@/lib/i18n-server";
import type { Locale } from "@/lib/i18n";
import { LEGAL_ENTITY } from "@/lib/config";
import { btnPrimary, btnGhostDark, btnGhostLight } from "@/lib/ui";

export const metadata = { title: "Despre noi" };
export const dynamic = "force-dynamic";

const PRINCIPLE_ICONS = [BanknotesIcon, BookOpenIcon, ScaleIcon, LockClosedIcon] as const;

const OPERATOR_LABELS: Record<Locale, { entity: string; taxId: string; reg: string; hq: string; direct: string }> = {
  ro: { entity: "Entitate operatoare", taxId: "Cod unic (CUI)", reg: "Reg. Comerțului", hq: "Sediu", direct: "Contact direct" },
  fr: { entity: "Opérateur", taxId: "Identifiant fiscal", reg: "Registre du commerce", hq: "Adresse", direct: "Contact direct" },
  en: { entity: "Operating entity", taxId: "Tax ID", reg: "Trade Register", hq: "Registered office", direct: "Direct contact" },
  es: { entity: "Entidad operadora", taxId: "NIF / CIF", reg: "Registro Mercantil", hq: "Sede", direct: "Contacto directo" },
};

function DirectorSignature() {
  return (
    <svg viewBox="0 0 180 48" className="h-10 w-36 text-asphalt/80" fill="none" aria-hidden="true">
      <path
        d="M8 34C14 18 23 10 25 22C26 32 18 40 28 33C36 27 42 18 47 26C51 32 45 36 53 31C61 26 67 21 72 28C75 32 82 22 90 25C95 27 98 33 106 27C114 21 122 18 126 26C129 31 138 24 148 25C157 26 164 23 172 21"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M14 39C48 34 102 31 164 33" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default async function AboutPage() {
  const [user, { locale, t }] = await Promise.all([getCurrentUser(), getServerMessages()]);
  const a = t.aboutPage;
  const fq = t.faqSection;
  const op = OPERATOR_LABELS[locale];

  const otherMembers = [
    {
      name: "Av. Gabriela Marinescu",
      photo: "/media/team-gabriela.jpg",
      ...a.members[0],
    },
    {
      name: "Elena Stănescu",
      photo: "/media/team-elena.jpg",
      ...a.members[1],
    },
  ];

  const keyFigures = [
    { value: "15", label: t.statsBand.items[1] },
    { value: "100%", label: t.statsBand.items[0] },
    { value: `72${t.statsBand.hoursSuffix}`, label: t.statsBand.items[2] },
    { value: `30${t.statsBand.daysSuffix}`, label: t.statsBand.items[3] },
  ];

  return (
    <>
      <PublicHeader loggedIn={Boolean(user)} />
      <main>
        <PageHero
          title={a.heroTitle}
          subtitle={a.heroSubtitle}
          image={{
            src: "/media/intrare-brasov-dn1.webp",
            alt: "Indicatoare rutiere reale pe DN1 la intrarea în Brașov",
            objectPosition: "object-[50%_45%]",
          }}
          actions={
            <>
              <Link href="/categorii" className={btnPrimary}>
                {a.heroCta1}
              </Link>
              <Link href="/contact" className={btnGhostDark}>
                {a.heroCta2}
              </Link>
            </>
          }
        />

        {/* Director highlight card: portrait left, concise story right */}
        <section className="border-b border-line bg-chalk py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <article className="grid overflow-hidden rounded-xl border border-line bg-white shadow-card lg:grid-cols-[0.42fr_0.58fr]">
              <div className="relative aspect-[4/5] bg-chalk lg:aspect-auto lg:min-h-[420px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/team-irina.jpg"
                  alt={`Irina Ionescu — ${a.directorRole}`}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <h2 className="font-cond text-3xl font-bold tracking-[-0.015em] text-asphalt sm:text-4xl">
                  {a.aboutHeading}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-mute sm:text-base">{a.directorP1}</p>
                <p className="mt-4 text-sm leading-relaxed text-mute sm:text-base">{a.directorP2}</p>

                <div className="mt-7 border-t border-line pt-5">
                  <DirectorSignature />
                  <p className="mt-2 font-cond text-xl font-bold text-asphalt">Irina Ionescu</p>
                  <p className="text-sm text-mute">{a.directorRole}</p>
                </div>
              </div>
            </article>

            {/* Other team members in a balanced Bento Grid */}
            <div className="mt-14">
              <div className="max-w-2xl">
                <h2 className="font-cond text-3xl font-bold tracking-[-0.015em] text-asphalt sm:text-4xl">
                  {a.teamTitle}
                </h2>
                <p className="mt-2 text-base text-mute">{a.teamSubtitle}</p>
              </div>

              <div className="mt-8 grid gap-5 lg:grid-cols-12">
                <article className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card transition-shadow hover:shadow-lift lg:col-span-5">
                  <div className="aspect-[4/3] overflow-hidden bg-chalk lg:aspect-[5/4]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/media/team-radu.jpg"
                      alt={`Ing. Radu Dumitrescu — ${a.leadRole}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="inline-block rounded bg-chalk px-2.5 py-1 font-mono text-xs font-semibold text-asphalt">
                        {a.leadTag}
                      </span>
                      <h3 className="mt-3 font-cond text-2xl font-bold text-asphalt">Ing. Radu Dumitrescu</h3>
                      <p className="mt-0.5 font-mono text-xs font-semibold text-sign">{a.leadRole}</p>
                      <p className="mt-3 text-sm leading-relaxed text-mute">{a.leadBio}</p>
                    </div>
                  </div>
                </article>

                <div className="grid gap-5 lg:col-span-7 lg:grid-rows-2">
                  {otherMembers.map((member) => (
                    <article
                      key={member.name}
                      className="group grid overflow-hidden rounded-xl border border-line bg-white shadow-card transition-shadow hover:shadow-lift sm:grid-cols-[200px_1fr]"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-chalk sm:aspect-auto sm:h-full">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={member.photo}
                          alt={`${member.name} — ${member.role}`}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex flex-col justify-center p-6">
                        <span className="inline-block w-fit rounded bg-chalk px-2.5 py-1 font-mono text-xs font-semibold text-asphalt">
                          {member.tag}
                        </span>
                        <h3 className="mt-3 font-cond text-2xl font-bold text-asphalt">{member.name}</h3>
                        <p className="mt-0.5 font-mono text-xs font-semibold text-sign">{member.role}</p>
                        <p className="mt-2.5 text-sm leading-relaxed text-mute">{member.bio}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* General overview & pull quote */}
        <section className="border-b border-line bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-5">
            <h2 className="font-cond text-3xl font-bold tracking-[-0.015em] text-asphalt sm:text-4xl">
              {a.visionTitle}
            </h2>

            <blockquote className="mt-8 rounded-xl border border-line bg-chalk p-6 sm:p-8">
              <p aria-hidden="true" className="font-cond text-4xl font-bold leading-none text-sign">
                „
              </p>
              <p className="mt-2 text-base font-medium leading-relaxed text-asphalt sm:text-lg">{a.visionQuote}</p>
              <footer className="mt-4 flex flex-wrap items-center gap-2 text-sm text-mute">
                <strong className="font-semibold text-asphalt">Irina Ionescu</strong>
                <span>· {a.directorRole}</span>
              </footer>
            </blockquote>

            <div className="mt-8 grid gap-6 text-base leading-relaxed text-mute sm:grid-cols-2">
              <div className="space-y-2">
                <h3 className="font-cond text-xl font-bold text-asphalt">{a.col1Title}</h3>
                <p className="text-sm leading-relaxed sm:text-base">{a.col1Body}</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-cond text-xl font-bold text-asphalt">{a.col2Title}</h3>
                <p className="text-sm leading-relaxed sm:text-base">{a.col2Body}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Key metrics band */}
        <section className="bg-asphalt py-14 text-white sm:py-16">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-wrap items-center gap-3">
              <CheckBadgeIcon className="h-7 w-7 text-signal-light" aria-hidden="true" />
              <h2 className="font-cond text-3xl font-bold tracking-[-0.015em] text-white sm:text-4xl">
                {a.statsTitle}
              </h2>
            </div>
            <dl className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {keyFigures.map((item) => (
                <div key={item.label} className="border-t border-white/20 pt-5">
                  <dt className="font-cond text-4xl font-bold tabular-nums text-signal-light sm:text-5xl">{item.value}</dt>
                  <dd className="mt-2 max-w-[26ch] text-sm text-white/85">{item.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Principles */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="max-w-2xl">
            <h2 className="font-cond text-3xl font-bold tracking-[-0.015em] text-asphalt sm:text-4xl">
              {a.principlesTitle}
            </h2>
            <p className="mt-3 text-base text-mute">{a.principlesSubtitle}</p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
            {a.principles.map((p, idx) => {
              const Icon = PRINCIPLE_ICONS[idx % PRINCIPLE_ICONS.length];
              return (
                <div key={p.title} className="bg-white p-6 sm:p-8">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-chalk text-asphalt">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-cond text-2xl font-bold text-asphalt">{p.title}</h3>
                  <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-mute sm:text-base">{p.body}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Integrated FAQ section */}
        <section id="faq" className="border-t border-line bg-chalk py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <h2 className="font-cond text-3xl font-bold tracking-[-0.015em] text-asphalt sm:text-4xl">
                {fq.title}
              </h2>
              <p className="mt-3 text-base text-mute">
                {fq.subtitleBefore}{" "}
                <Link href="/intrebari-frecvente" className="font-semibold text-sign underline underline-offset-4 hover:text-asphalt">
                  {fq.allQuestions}
                </Link>{" "}
                {fq.or}{" "}
                <Link href="/contact" className="font-semibold text-sign underline underline-offset-4 hover:text-asphalt">
                  {fq.writeUs}
                </Link>
                .
              </p>
            </div>

            <div className="space-y-3">
              {fq.items.map((item) => (
                <details key={item.q} className="group rounded-xl border border-line bg-white shadow-card">
                  <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-asphalt [&::-webkit-details-marker]:hidden">
                    <span>{item.q}</span>
                    <ChevronDownIcon
                      className="h-5 w-5 shrink-0 text-mute transition-transform duration-300 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="border-t border-line px-5 py-4 text-sm leading-relaxed text-mute sm:text-base">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Operator dossier */}
        <section className="border-t border-line bg-white py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.55fr_0.45fr] lg:items-center">
            <div>
              <h2 className="font-cond text-3xl font-bold tracking-[-0.015em] text-asphalt sm:text-4xl">
                {a.operatorTitle}
              </h2>
              <p className="mt-3 max-w-[58ch] text-base text-mute">{a.operatorSubtitle}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/inscriere" className={btnPrimary}>
                  {t.nav.startSignup}
                </Link>
                <Link href="/confidentialitate" className={btnGhostLight}>
                  <span>{a.privacyCta}</span>
                  <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <dl className="divide-y divide-line rounded-xl border border-line bg-chalk px-6 py-2 text-sm">
              <div className="py-4">
                <dt className="text-xs text-mute">{op.entity}</dt>
                <dd className="mt-1 font-semibold text-asphalt">{LEGAL_ENTITY.companyPlaceholder}</dd>
              </div>
              <div className="grid grid-cols-2 gap-4 py-4">
                <div>
                  <dt className="text-xs text-mute">{op.taxId}</dt>
                  <dd className="mt-1 font-mono text-asphalt">{LEGAL_ENTITY.cuiPlaceholder}</dd>
                </div>
                <div>
                  <dt className="text-xs text-mute">{op.reg}</dt>
                  <dd className="mt-1 font-mono text-asphalt">{LEGAL_ENTITY.regComPlaceholder}</dd>
                </div>
              </div>
              <div className="py-4">
                <dt className="text-xs text-mute">{op.hq}</dt>
                <dd className="mt-1 text-asphalt">{LEGAL_ENTITY.addressPlaceholder}</dd>
              </div>
              <div className="py-4">
                <dt className="text-xs text-mute">{op.direct}</dt>
                <dd className="mt-1 font-mono text-xs text-asphalt">
                  {LEGAL_ENTITY.contactEmail} · {LEGAL_ENTITY.phonePlaceholder}
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
