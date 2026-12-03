"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircleIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import { Button, FieldCheckbox, FieldInput, FieldLabel, FieldSelect, NoticeBox } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";
import { useI18n } from "@/components/i18n-provider";
import { EU_COUNTRIES } from "@/lib/config";
import type { SeedCategory } from "@/lib/data/seed-content";
import { localizeCategory } from "@/lib/data/category-i18n";
import { feeFor, formatMoney, suggestedSchedule, type Currency } from "@/lib/domain/money";

type FieldKey = "fullName" | "email" | "phone" | "address" | "profession" | "message" | "consent";

export function SignupForm({
  categories,
  initialCategoryCode,
}: {
  categories: SeedCategory[];
  initialCategoryCode?: string;
}) {
  const { locale, t } = useI18n();
  const s = t.signupPage;
  const toast = useToast();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("RO");
  const [address, setAddress] = useState("");
  const [profession, setProfession] = useState("");
  const [categoryCode, setCategoryCode] = useState(
    categories.find((c) => c.code === initialCategoryCode)?.code ?? "B",
  );
  const [topic, setTopic] = useState(s.topics[0]);
  const [currency, setCurrency] = useState<Currency>("EUR");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldKey, string>>>({});

  useEffect(() => {
    setTopic(s.topics[0]);
  }, [locale, s.topics]);

  const selectedCat = categories.find((c) => c.code === categoryCode) ?? categories[0];
  const selectedLocalized = localizeCategory(selectedCat, locale);
  const fees = feeFor(selectedCat, currency);
  const schedule = suggestedSchedule(selectedCat, currency);
  const countryLabel = EU_COUNTRIES.find((c) => c.code === country)?.name ?? country;

  function clearFieldError(key: FieldKey) {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function validateFields(): Partial<Record<FieldKey, string>> {
    const errs: Partial<Record<FieldKey, string>> = {};
    if (fullName.trim().length < 3) errs.fullName = `${s.fullName} (min. 3)`;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errs.email = `${s.email} (invalid)`;
    const digits = phone.replace(/[^0-9]/g, "");
    if (digits.length < 8 || digits.length > 15) errs.phone = s.phonePh;
    if (address.trim().length < 4) errs.address = s.addressPh;
    if (profession.trim().length < 2) errs.profession = s.professionPh;
    if (message.trim().length < 10) errs.message = `${s.message} (min. 10)`;
    if (!consent) errs.consent = `${s.consentBefore} ${s.terms}`;
    return errs;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const errs = validateFields();
    setFieldErrors(errs);

    if (Object.keys(errs).length > 0) {
      const firstKey = Object.keys(errs)[0] as FieldKey;
      const msg = errs[firstKey] || "Check form fields.";
      toast.error(msg, s.title);
      document.getElementById(`in-${firstKey}`)?.focus();
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          country: countryLabel,
          address: address.trim(),
          profession: profession.trim(),
          categoryCode,
          topic: `[${categoryCode}] ${topic}`,
          message: message.trim(),
          locale,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data.error || "Error";
        setError(msg);
        toast.error(msg);
      } else {
        setSubmittedId(data.id);
        toast.success(s.successTitle);
      }
    } catch {
      const msg = "Network error";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  if (submittedId) {
    const bodyText = s.successBody
      .replace("{{name}}", fullName)
      .replace("{{category}}", `${selectedCat.code} — ${selectedLocalized.title}`)
      .replace("{{country}}", countryLabel)
      .replace("{{email}}", email)
      .replace("{{phone}}", phone);

    return (
      <div className="mx-auto max-w-2xl rounded-xl border-2 border-asphalt bg-surface p-8 text-asphalt shadow-card">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-signal text-white">
            <CheckCircleIcon className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-cond text-3xl font-bold">{s.successTitle}</h2>
            <p className="font-mono text-xs text-mute">
              {s.successRef}: {submittedId}
            </p>
          </div>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-mute sm:text-base">{bodyText}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/categorii"
            className="inline-flex min-h-[44px] items-center rounded bg-asphalt px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink"
          >
            {s.backCategories}
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmittedId(null);
              setMessage("");
            }}
            className="inline-flex min-h-[44px] items-center rounded border border-line bg-chalk px-5 py-2.5 text-sm font-semibold text-asphalt hover:bg-white"
          >
            {s.sendAnother}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
      <form noValidate onSubmit={onSubmit} className="space-y-5 rounded-xl border border-line bg-surface p-6 sm:p-8">
        {error ? <NoticeBox tone="error">{error}</NoticeBox> : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="in-fullName">{s.fullName}</FieldLabel>
            <FieldInput
              id="in-fullName"
              value={fullName}
              aria-invalid={Boolean(fieldErrors.fullName)}
              onChange={(e) => {
                setFullName(e.target.value);
                clearFieldError("fullName");
              }}
              placeholder={s.fullNamePh}
              className="mt-1.5"
            />
            {fieldErrors.fullName ? <p className="mt-1 text-xs font-medium text-danger">{fieldErrors.fullName}</p> : null}
          </div>

          <div>
            <FieldLabel htmlFor="in-email">{s.email}</FieldLabel>
            <FieldInput
              id="in-email"
              type="email"
              value={email}
              aria-invalid={Boolean(fieldErrors.email)}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError("email");
              }}
              placeholder={s.emailPh}
              className="mt-1.5"
            />
            {fieldErrors.email ? <p className="mt-1 text-xs font-medium text-danger">{fieldErrors.email}</p> : null}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="in-phone">{s.phone}</FieldLabel>
            <FieldInput
              id="in-phone"
              type="tel"
              value={phone}
              aria-invalid={Boolean(fieldErrors.phone)}
              onChange={(e) => {
                setPhone(e.target.value);
                clearFieldError("phone");
              }}
              placeholder={s.phonePh}
              className="mt-1.5"
            />
            {fieldErrors.phone ? <p className="mt-1 text-xs font-medium text-danger">{fieldErrors.phone}</p> : null}
          </div>

          <div>
            <FieldLabel htmlFor="in-country">{s.country}</FieldLabel>
            <FieldSelect id="in-country" value={country} onChange={(e) => setCountry(e.target.value)} className="mt-1.5">
              {EU_COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </FieldSelect>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="in-address">{s.address}</FieldLabel>
            <FieldInput
              id="in-address"
              value={address}
              aria-invalid={Boolean(fieldErrors.address)}
              onChange={(e) => {
                setAddress(e.target.value);
                clearFieldError("address");
              }}
              placeholder={s.addressPh}
              className="mt-1.5"
            />
            {fieldErrors.address ? <p className="mt-1 text-xs font-medium text-danger">{fieldErrors.address}</p> : null}
          </div>

          <div>
            <FieldLabel htmlFor="in-profession">{s.profession}</FieldLabel>
            <FieldInput
              id="in-profession"
              value={profession}
              aria-invalid={Boolean(fieldErrors.profession)}
              onChange={(e) => {
                setProfession(e.target.value);
                clearFieldError("profession");
              }}
              placeholder={s.professionPh}
              className="mt-1.5"
            />
            {fieldErrors.profession ? (
              <p className="mt-1 text-xs font-medium text-danger">{fieldErrors.profession}</p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="in-category">{s.category}</FieldLabel>
            <FieldSelect
              id="in-category"
              value={categoryCode}
              onChange={(e) => setCategoryCode(e.target.value)}
              className="mt-1.5"
            >
              {categories.map((cat) => {
                const loc = localizeCategory(cat, locale);
                return (
                  <option key={cat.code} value={cat.code}>
                    {cat.code} — {loc.title} ({formatMoney(currency === "RON" ? cat.fee_ron : cat.fee_eur, currency, t.locale)})
                  </option>
                );
              })}
            </FieldSelect>
          </div>

          <div>
            <FieldLabel htmlFor="in-topic">{s.topic}</FieldLabel>
            <FieldSelect id="in-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="mt-1.5">
              {s.topics.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </FieldSelect>
          </div>
        </div>

        <div>
          <FieldLabel htmlFor="in-message">{s.message}</FieldLabel>
          <textarea
            id="in-message"
            rows={4}
            value={message}
            aria-invalid={Boolean(fieldErrors.message)}
            onChange={(e) => {
              setMessage(e.target.value);
              clearFieldError("message");
            }}
            placeholder={s.messagePh}
            className="mt-1.5 w-full rounded border border-line bg-white px-3 py-2 text-sm text-asphalt transition-colors focus:border-asphalt focus:outline-none"
          />
          {fieldErrors.message ? <p className="mt-1 text-xs font-medium text-danger">{fieldErrors.message}</p> : null}
        </div>

        <div className="rounded-lg border border-line bg-chalk p-4">
          <label htmlFor="in-consent" className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-asphalt">
            <FieldCheckbox
              id="in-consent"
              checked={consent}
              onCheckedChange={(checked) => {
                setConsent(checked);
                clearFieldError("consent");
              }}
              className="mt-0.5"
            />
            <span>
              {s.consentBefore}{" "}
              <Link href="/termeni" className="font-semibold text-sign underline underline-offset-2">
                {s.terms}
              </Link>{" "}
              {s.and}{" "}
              <Link href="/confidentialitate" className="font-semibold text-sign underline underline-offset-2">
                {s.privacy}
              </Link>
              .
            </span>
          </label>
          {fieldErrors.consent ? <p className="mt-1.5 text-xs font-medium text-danger">{fieldErrors.consent}</p> : null}
        </div>

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? s.submitting : s.submit}
        </Button>
      </form>

      <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-xl border border-line bg-asphalt p-6 text-white">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-signal-light">{s.summaryTitle}</span>
            <div className="inline-flex rounded border border-white/20 p-0.5 text-xs">
              {(["EUR", "RON"] as const).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => setCurrency(curr)}
                  className={`rounded px-2.5 py-1 font-mono font-semibold transition-colors ${
                    currency === curr ? "bg-signal text-white" : "text-white/80 hover:text-white"
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
          </div>

          <h2 className="mt-4 font-cond text-2xl font-bold text-white">
            {selectedCat.code} — {selectedLocalized.title}
          </h2>
          <p className="mt-1 text-sm text-white/75">{selectedLocalized.short}</p>

          <dl className="mt-5 space-y-3 border-t border-white/15 pt-4 text-sm">
            <div className="flex items-baseline justify-between gap-2">
              <dt className="text-white/75">{s.totalFee}</dt>
              <dd className="font-cond text-3xl font-bold tabular-nums text-signal-light">
                {formatMoney(fees.total, currency, t.locale)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <dt className="text-white/70">{s.installments.replace("{{n}}", String(schedule.length))}</dt>
              <dd className="font-mono font-semibold text-white">
                {formatMoney(fees.minFirst, currency, t.locale)} {s.firstInstallment}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <dt className="text-white/70">{s.examOnline}</dt>
              <dd className="font-mono text-white">
                {s.examSpec
                  .replaceAll("{{q}}", String(selectedCat.exam_question_count))
                  .replace("{{pass}}", String(selectedCat.exam_pass_mark))}
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-xl border border-line bg-white p-5 text-xs leading-relaxed text-mute">
          <div className="flex items-center gap-2 font-semibold text-asphalt">
            <ShieldCheckIcon className="h-5 w-5 text-sign" aria-hidden="true" />
            <span>{s.noImmediateTitle}</span>
          </div>
          <p className="mt-2">{s.noImmediateBody}</p>
        </div>
      </aside>
    </div>
  );
}
