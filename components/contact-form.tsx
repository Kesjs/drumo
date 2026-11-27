"use client";

import { useEffect, useState } from "react";
import { Button, FieldInput, FieldLabel, FieldSelect, FieldTextarea, NoticeBox } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";
import { useI18n } from "@/components/i18n-provider";

type ContactField = "name" | "email" | "message";

export function ContactForm() {
  const { locale, t } = useI18n();
  const c = t.contactPage;
  const toast = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(c.topics[0]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ContactField, string>>>({});

  useEffect(() => {
    setTopic(c.topics[0]);
  }, [locale, c.topics]);

  function clearFieldError(k: ContactField) {
    setFieldErrors((prev) => {
      if (!prev[k]) return prev;
      const next = { ...prev };
      delete next[k];
      return next;
    });
  }

  function validate(): Partial<Record<ContactField, string>> {
    const errs: Partial<Record<ContactField, string>> = {};
    if (name.trim().length < 2) errs.name = `${c.formName} (min. 2)`;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errs.email = `${c.formEmail} (invalid)`;
    if (message.trim().length < 10) errs.message = `${c.formMessage} (min. 10)`;
    return errs;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    const errs = validate();
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      const firstKey = Object.keys(errs)[0] as ContactField;
      toast.error(errs[firstKey] || "Check form fields.");
      const idMap: Record<ContactField, string> = { name: "c-name", email: "c-email", message: "c-msg" };
      document.getElementById(idMap[firstKey])?.focus();
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
          locale,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data.error || "Error";
        setStatus({ type: "err", text: msg });
        toast.error(msg);
      } else {
        setStatus({ type: "ok", text: c.sentMsg });
        toast.success(c.sentMsg, c.sentToast);
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      const msg = "Network error";
      setStatus({ type: "err", text: msg });
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-4 rounded-xl border border-line bg-white p-6 sm:p-8">
      {status ? (
        <NoticeBox tone={status.type === "ok" ? "success" : "error"}>{status.text}</NoticeBox>
      ) : null}

      <div>
        <FieldLabel htmlFor="c-name">{c.formName}</FieldLabel>
        <FieldInput
          id="c-name"
          value={name}
          aria-invalid={Boolean(fieldErrors.name)}
          onChange={(e) => {
            setName(e.target.value);
            clearFieldError("name");
          }}
          placeholder={c.formNamePh}
          className="mt-1.5"
        />
        {fieldErrors.name ? <p className="mt-1 text-xs font-medium text-danger">{fieldErrors.name}</p> : null}
      </div>

      <div>
        <FieldLabel htmlFor="c-email">{c.formEmail}</FieldLabel>
        <FieldInput
          id="c-email"
          type="email"
          value={email}
          aria-invalid={Boolean(fieldErrors.email)}
          onChange={(e) => {
            setEmail(e.target.value);
            clearFieldError("email");
          }}
          placeholder={c.formEmailPh}
          className="mt-1.5"
        />
        {fieldErrors.email ? <p className="mt-1 text-xs font-medium text-danger">{fieldErrors.email}</p> : null}
      </div>

      <div>
        <FieldLabel htmlFor="c-topic">{c.formTopic}</FieldLabel>
        <FieldSelect id="c-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="mt-1.5">
          {c.topics.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </FieldSelect>
      </div>

      <div>
        <FieldLabel htmlFor="c-msg">{c.formMessage}</FieldLabel>
        <FieldTextarea
          id="c-msg"
          value={message}
          aria-invalid={Boolean(fieldErrors.message)}
          onChange={(e) => {
            setMessage(e.target.value);
            clearFieldError("message");
          }}
          placeholder={c.formMessagePh}
          className="mt-1.5"
        />
        {fieldErrors.message ? <p className="mt-1 text-xs font-medium text-danger">{fieldErrors.message}</p> : null}
      </div>

      <Button type="submit" disabled={loading}>
        {loading ? c.submitting : c.submit}
      </Button>
    </form>
  );
}
