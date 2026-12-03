"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, X, Mail, MessageCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { LEGAL_ENTITY, WHATSAPP } from "@/lib/config";
import { Logo } from "./logo";
import { FloatingActions } from "./floating-actions";
import { LanguageSwitcher } from "./language-switcher";
import { useI18n } from "./i18n-provider";

type NavItem =
  | { kind: "link"; href: string; label: string }
  | {
      kind: "dropdown";
      id: string;
      label: string;
      items: Array<{ href: string; label: string; desc: string }>;
    };

const ctaBtn =
  "inline-flex min-h-[40px] items-center rounded-lg bg-signal px-4 py-2 text-sm font-semibold text-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:bg-signal-deep active:translate-y-0";

export function PublicHeader({
  loggedIn = false,
  overlay = false,
}: {
  loggedIn?: boolean;
  overlay?: boolean;
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [mobilePlatformOpen, setMobilePlatformOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();

  const publicNav: NavItem[] = [
    { kind: "link", href: "/categorii", label: t.nav.categories },
    { kind: "link", href: "/servicii", label: t.nav.services },
    { kind: "link", href: "/cum-functioneaza", label: t.nav.howItWorks },
    {
      kind: "dropdown",
      id: "platforma",
      label: t.nav.platform,
      items: [
        { href: "/cursuri", label: t.nav.courses, desc: t.nav.coursesDesc },
        { href: "/examen", label: t.nav.exam, desc: t.nav.examDesc },
        { href: "/verificare", label: t.nav.verify, desc: t.nav.verifyDesc },
      ],
    },
    { kind: "link", href: "/despre-noi", label: t.nav.about },
    { kind: "link", href: "/contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!openDropdown) return;
    function onDocDown(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenDropdown(null);
    }
    document.addEventListener("mousedown", onDocDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openDropdown]);

  const solid = !overlay || scrolled || open;
  const tone = solid ? "text-asphalt" : "text-white";
  const navTone = solid ? "text-mute hover:text-asphalt" : "text-white/90 hover:text-white";

  return (
    <motion.header
      initial={reduce ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`${overlay ? "fixed inset-x-0" : "sticky"} top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300 ${
        solid
          ? "border-b border-line bg-surface/95 shadow-card backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 transition-[height] duration-300 sm:gap-4 sm:px-5 ${
          solid ? "h-16" : "h-20"
        }`}
      >
        <Link href="/" aria-label={`PermiStart — ${t.brandTagline}`} className={`shrink-0 transition-colors ${tone}`}>
          <Logo className="h-9 sm:h-10" onDark={!solid} />
        </Link>

        <nav ref={navRef} aria-label={t.nav.platform} className="hidden items-center gap-5 whitespace-nowrap text-sm lg:flex">
          {publicNav.map((item) => {
            if (item.kind === "link") {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenDropdown(null)}
                  className={`relative py-1 font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-signal after:transition-transform after:duration-200 hover:after:scale-x-100 ${navTone}`}
                >
                  {item.label}
                </Link>
              );
            }

            const isOpen = openDropdown === item.id;
            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.id)}
                onMouseLeave={() => setOpenDropdown((cur) => (cur === item.id ? null : cur))}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => setOpenDropdown((cur) => (cur === item.id ? null : item.id))}
                  className={`inline-flex items-center gap-1.5 py-1 font-medium transition-colors focus:outline-none ${navTone}`}
                >
                  <span>{item.label}</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen ? (solid ? "rotate-180 text-signal" : "rotate-180 text-signal-light") : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen ? (
                  <div className="absolute left-0 top-full pt-2">
                    <div
                      role="menu"
                      className="w-64 rounded-xl border border-line bg-surface p-2 text-asphalt shadow-lift"
                    >
                      {item.items.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          role="menuitem"
                          onClick={() => setOpenDropdown(null)}
                          className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-chalk"
                        >
                          <span className="block text-sm font-semibold text-asphalt">{sub.label}</span>
                          <span className="mt-0.5 block whitespace-normal text-xs text-mute">{sub.desc}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <LanguageSwitcher onDarkOverlay={!solid} />

          <div className="hidden items-center gap-2 md:flex">
            {loggedIn ? (
              <Link href="/tablou-de-bord" className={ctaBtn}>
                {t.nav.dashboard}
              </Link>
            ) : (
              <>
                <Link
                  href="/conectare"
                  className={`inline-flex min-h-[40px] items-center rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                    solid ? "text-asphalt hover:bg-chalk" : "text-white hover:bg-white/10"
                  }`}
                >
                  {t.nav.login}
                </Link>
                <Link href="/inscriere" className={ctaBtn}>
                  {t.nav.signup}
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            className={`inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-lg border transition-colors lg:hidden ${
              solid
                ? "border-line bg-surface text-asphalt hover:bg-chalk"
                : "border-white/25 bg-asphalt/55 text-white hover:bg-asphalt/80"
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-surface px-4 py-4 shadow-lift lg:hidden"
        >
          <nav aria-label={t.nav.platform} className="space-y-1">
            {publicNav.map((item) => {
              if (item.kind === "link") {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[46px] items-center justify-between rounded-lg px-3 text-base font-semibold text-asphalt transition-colors hover:bg-chalk"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-mute" aria-hidden="true" />
                  </Link>
                );
              }
              return (
                <div key={item.id} className="rounded-lg border border-line bg-chalk/60">
                  <button
                    type="button"
                    aria-expanded={mobilePlatformOpen}
                    onClick={() => setMobilePlatformOpen((v) => !v)}
                    className="flex min-h-[46px] w-full items-center justify-between px-3 text-base font-semibold text-asphalt"
                  >
                    <span>{item.label}</span>
                    <ChevronDownIcon
                      className={`h-4 w-4 text-mute transition-transform duration-200 ${
                        mobilePlatformOpen ? "rotate-180 text-signal" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {mobilePlatformOpen ? (
                    <div className="space-y-1 border-t border-line px-2 py-2">
                      {item.items.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm font-medium text-asphalt hover:bg-white"
                        >
                          <span className="block font-semibold">{sub.label}</span>
                          <span className="block text-xs text-mute">{sub.desc}</span>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="mt-4 grid gap-2.5 border-t border-line pt-4">
            {loggedIn ? (
              <Link
                href="/tablou-de-bord"
                onClick={() => setOpen(false)}
                className="flex min-h-[46px] items-center justify-center rounded-lg bg-signal px-4 font-semibold text-white hover:bg-signal-deep"
              >
                {t.nav.dashboard}
              </Link>
            ) : (
              <>
                <Link
                  href="/inscriere"
                  onClick={() => setOpen(false)}
                  className="flex min-h-[46px] items-center justify-center rounded-lg bg-signal px-4 font-semibold text-white hover:bg-signal-deep"
                >
                  {t.nav.startSignup}
                </Link>
                <Link
                  href="/conectare"
                  onClick={() => setOpen(false)}
                  className="flex min-h-[46px] items-center justify-center rounded-lg border border-line bg-chalk px-4 font-semibold text-asphalt hover:border-asphalt"
                >
                  {t.nav.login}
                </Link>
              </>
            )}
          </div>
        </motion.div>
      ) : null}
    </motion.header>
  );
}

function RoadLine() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className="h-1 w-full"
      style={{
        backgroundImage: "repeating-linear-gradient(90deg, #3b82f6 0 22px, transparent 22px 40px)",
      }}
      animate={reduce ? undefined : { backgroundPositionX: ["0px", "-40px"] }}
      transition={reduce ? undefined : { duration: 1.4, ease: "linear", repeat: Infinity }}
    />
  );
}

const linkCls =
  "inline-flex min-h-[34px] items-center gap-1.5 text-chalk/75 transition-colors hover:text-signal-light hover:underline";

export function PublicFooter() {
  const { t, locale } = useI18n();
  const reduce = useReducedMotion();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");

  const col = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] as const },
        };

  async function submitNewsletter(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), locale }),
      });
      if (res.ok) {
        setStatus("ok");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const waHref = `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(WHATSAPP.message)}`;

  return (
    <>
      <footer className="bg-ink text-sm text-chalk/80">
        {/* Top CTA strip */}
        <div className="border-b border-white/10 bg-signal text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center">
            <p className="font-cond text-xl font-bold tracking-tight sm:text-2xl">{t.footer.ctaBannerTitle}</p>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-asphalt shadow-card transition-transform hover:-translate-y-0.5 hover:bg-chalk"
            >
              <span>{t.footer.ctaBannerBtn}</span>
              <ArrowRight className="h-4 w-4 text-signal" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <RoadLine />

        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.25fr_0.95fr_1.2fr]">
          {/* Brand & contact column */}
          <motion.div {...col(0)} className="space-y-3">
            <Link href="/" aria-label="PermiStart" className="inline-block text-white">
              <Logo className="h-11" tagline={false} onDark />
            </Link>
            <p className="max-w-[36ch] pt-1 text-chalk/85">{t.footer.tagline}</p>
            <div className="space-y-1 text-xs text-chalk/65">
              <p>{LEGAL_ENTITY.contactEmail}</p>
              <p>{LEGAL_ENTITY.phonePlaceholder}</p>
              <p>{LEGAL_ENTITY.addressPlaceholder}</p>
            </div>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={`mailto:${LEGAL_ENTITY.contactEmail}`}
                aria-label={LEGAL_ENTITY.contactEmail}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-signal-light hover:bg-signal"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.floating.whatsapp}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-signal-light hover:bg-signal"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Quick links column */}
          <motion.div {...col(1)} className="space-y-2.5">
            <p className="font-cond text-lg font-bold text-white">{t.footer.linksCol}</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-0.5 sm:grid-cols-1">
              <li>
                <Link className={linkCls} href="/categorii">
                  <ArrowRight className="h-3.5 w-3.5 text-signal-light" aria-hidden="true" />
                  <span>{t.nav.categories}</span>
                </Link>
              </li>
              <li>
                <Link className={linkCls} href="/servicii">
                  <ArrowRight className="h-3.5 w-3.5 text-signal-light" aria-hidden="true" />
                  <span>{t.nav.services}</span>
                </Link>
              </li>
              <li>
                <Link className={linkCls} href="/cum-functioneaza">
                  <ArrowRight className="h-3.5 w-3.5 text-signal-light" aria-hidden="true" />
                  <span>{t.nav.howItWorks}</span>
                </Link>
              </li>
              <li>
                <Link className={linkCls} href="/despre-noi">
                  <ArrowRight className="h-3.5 w-3.5 text-signal-light" aria-hidden="true" />
                  <span>{t.nav.about}</span>
                </Link>
              </li>
              <li>
                <Link className={linkCls} href="/contact">
                  <ArrowRight className="h-3.5 w-3.5 text-signal-light" aria-hidden="true" />
                  <span>{t.nav.contact}</span>
                </Link>
              </li>
              <li>
                <Link className={linkCls} href="/termeni">
                  <ArrowRight className="h-3.5 w-3.5 text-signal-light" aria-hidden="true" />
                  <span>{t.footer.terms}</span>
                </Link>
              </li>
              <li>
                <Link className={linkCls} href="/confidentialitate">
                  <ArrowRight className="h-3.5 w-3.5 text-signal-light" aria-hidden="true" />
                  <span>{t.footer.privacy}</span>
                </Link>
              </li>
              <li>
                <Link className={linkCls} href="/rambursari">
                  <ArrowRight className="h-3.5 w-3.5 text-signal-light" aria-hidden="true" />
                  <span>{t.footer.refunds}</span>
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter column */}
          <motion.div {...col(2)} className="space-y-3">
            <p className="font-cond text-lg font-bold text-white">{t.footer.newsletterTitle}</p>
            <p className="max-w-[38ch] text-xs leading-relaxed text-chalk/70">{t.footer.newsletterDesc}</p>
            <form onSubmit={submitNewsletter} className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                {t.footer.newsletterPlaceholder}
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder={t.footer.newsletterPlaceholder}
                className="min-h-[44px] flex-1 rounded-full border border-white/15 bg-white px-4 text-sm text-asphalt placeholder:text-mute focus:border-signal-light focus:outline-none"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="min-h-[44px] shrink-0 rounded-full bg-signal px-5 text-sm font-semibold text-white transition-colors hover:bg-signal-deep disabled:opacity-60"
              >
                {t.footer.newsletterBtn}
              </button>
            </form>
            {status === "ok" ? (
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{t.footer.newsletterSuccess}</span>
              </p>
            ) : null}
            {status === "error" ? (
              <p className="text-xs font-medium text-rose-400">{t.footer.newsletterError}</p>
            ) : null}
          </motion.div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-5 py-6 pb-20 text-xs text-chalk/60 sm:flex-row sm:items-center sm:pb-6">
            <span className="shrink-0 font-semibold text-signal-light">{t.footer.copyright}</span>
            <p className="max-w-[78ch]">{t.footer.disclaimer}</p>
          </div>
        </div>
      </footer>
      <FloatingActions />
    </>
  );
}
