import Link from "next/link";
import {
  AcademicCapIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChatBubbleLeftRightIcon,
  DevicePhoneMobileIcon,
} from "@heroicons/react/24/outline";
import { PublicHeader, PublicFooter } from "@/components/site-chrome";
import { PageHero } from "@/components/page-hero";
import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";
import { getCurrentUser } from "@/lib/data/store";
import { getServerMessages } from "@/lib/i18n-server";
import { WHATSAPP } from "@/lib/config";
import { getTestimonials } from "@/lib/testimonials";
import { btnPrimary, btnGhostDark } from "@/lib/ui";

export const metadata = {
  title: "Servicii",
  description:
    "Servicii complete de pregătire teoretică auto pentru toate cele 15 categorii europene, examen supravegheat online și atestat cu cod QR.",
};
export const dynamic = "force-dynamic";

const BLOCK_META = [
  {
    id: "pregatire-teoretica",
    image: "/media/permis-ro-categorii.jpg",
    alt: "Model european de permis de conducere cu tabelul celor 15 categorii AM–DE",
    ctaHref: "/categorii",
    imageLeft: false,
    contain: true,
  },
  {
    id: "formare-diaspora",
    image: "/media/sofer-permis-mana.jpg",
    alt: "Șofer la volanul autoturismului prezentând un card european model",
    ctaHref: "/inscriere",
    imageLeft: true,
    contain: false,
  },
  {
    id: "examen-si-atestat",
    image: "/media/cat-b.jpg",
    alt: "Autoturism pregătit pentru cursanții categoriei B",
    ctaHref: "/verificare",
    imageLeft: false,
    contain: false,
  },
];

export default async function ServicesPage() {
  const [user, { locale, t }] = await Promise.all([getCurrentUser(), getServerMessages()]);
  const sp = t.servicesPage;
  const testimonials = getTestimonials(locale);
  const whatsappHref = `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(WHATSAPP.message)}`;

  return (
    <>
      <PublicHeader loggedIn={Boolean(user)} />
      <main>
        <PageHero
          title={sp.heroTitle}
          subtitle={sp.heroSubtitle}
          image={{
            src: "/media/autostrada-sibiu.webp",
            alt: "Autostradă modernă din România",
            objectPosition: "object-[50%_55%]",
          }}
          actions={
            <>
              <Link href="/categorii" className={btnPrimary}>
                {sp.heroCta1}
              </Link>
              <Link href="/contact" className={btnGhostDark}>
                {sp.heroCta2}
              </Link>
            </>
          }
        />

        <section className="bg-chalk py-16 sm:py-20">
          <div className="mx-auto max-w-6xl space-y-10 px-5">
            {BLOCK_META.map((meta, idx) => {
              const copy = sp.blocks[idx];
              return (
                <article
                  key={meta.id}
                  id={meta.id}
                  className="grid overflow-hidden rounded-xl border border-line bg-white shadow-card lg:grid-cols-2"
                >
                  <div
                    className={`flex flex-col justify-center p-7 sm:p-10 lg:p-12 ${
                      meta.imageLeft ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <h2 className="font-cond text-3xl font-bold leading-[1.1] tracking-[-0.015em] text-asphalt sm:text-4xl">
                      {copy.title}
                    </h2>
                    <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-mute sm:text-base">{copy.body}</p>
                    <div className="mt-7">
                      <Link
                        href={meta.ctaHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded bg-asphalt px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink"
                      >
                        <span>{copy.cta}</span>
                        <ArrowRightIcon className="h-4 w-4 text-signal-light" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div
                    className={`relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] ${
                      meta.contain ? "bg-chalk p-5 sm:p-8" : "bg-asphalt"
                    } ${meta.imageLeft ? "lg:order-1" : "lg:order-2"}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={meta.image}
                      alt={meta.alt}
                      loading="lazy"
                      className={`h-full w-full ${meta.contain ? "object-contain drop-shadow-md" : "object-cover"}`}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="border-y border-line bg-white py-14 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-3">
            <div className="flex flex-col justify-between">
              <div>
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-chalk text-asphalt">
                  <AcademicCapIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-cond text-2xl font-bold text-asphalt">{sp.support[0].title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{sp.support[0].body}</p>
              </div>
              <Link
                href="/categorii"
                className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
              >
                <span>{sp.support[0].cta}</span>
                <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-chalk text-asphalt">
                  <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-cond text-2xl font-bold text-asphalt">{sp.support[1].title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{sp.support[1].body}</p>
              </div>
              <Link
                href="/contact"
                className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
              >
                <span>{sp.support[1].cta}</span>
                <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-chalk text-asphalt">
                  <DevicePhoneMobileIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-cond text-2xl font-bold text-asphalt">{sp.support[2].title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{sp.support[2].body}</p>
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
              >
                <span>{sp.support[2].cta}</span>
                <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
              <div>
                <h2 className="font-cond text-4xl font-bold tracking-[-0.015em] text-asphalt md:text-5xl">
                  {sp.testimonialsTitle}
                </h2>
                <p className="mt-2 max-w-[58ch] text-base text-mute">{sp.testimonialsSubtitle}</p>
              </div>
              <Link
                href="/verificare"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-sign underline underline-offset-4 hover:text-asphalt"
              >
                <span>{sp.verifyCta}</span>
                <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-8">
            <StaggerTestimonials items={testimonials} />
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
