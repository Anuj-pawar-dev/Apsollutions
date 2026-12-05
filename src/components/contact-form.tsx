"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  Check,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { siteConfig, whatsappHref } from "@/lib/site";

type Values = {
  name: string;
  business: string;
  phone: string;
  email: string;
  service: string;
  budget: string;
  message: string;
  website: string;
};

const initialValues: Values = {
  name: "",
  business: "",
  phone: "",
  email: "",
  service: "Business website",
  budget: "Not sure yet",
  message: "",
  website: "",
};

const services = [
  "Business website",
  "Cafe / restaurant system",
  "Local SEO & Google profile",
  "Care & support plan",
  "Not sure yet",
];

const budgets = [
  "Not sure yet",
  "Under ₹15,000",
  "₹15,000 – ₹30,000",
  "₹30,000 – ₹60,000",
  "₹60,000+",
  "Monthly subscription",
];

const inputClass =
  "w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 focus:outline-none";

export function ContactForm() {
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "fallback"
  >("idle");
  const [serverError, setServerError] = useState("");

  const update = (key: keyof Values, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setServerError("");
  };

  const validate = () => {
    const next: Partial<Record<keyof Values, string>> = {};
    if (values.name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    const digits = values.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      next.phone = "Enter a phone number with at least 10 digits.";
    }
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
      next.email = "That email address doesn't look right.";
    }
    if (values.message.trim().length < 10) {
      next.message = "Tell us a little more — at least a sentence.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const summary = useMemo(() => {
    const lines = [
      `Name: ${values.name}`,
      values.business ? `Business: ${values.business}` : "",
      `Phone: ${values.phone}`,
      values.email ? `Email: ${values.email}` : "",
      `Interested in: ${values.service}`,
      `Budget: ${values.budget}`,
      "",
      values.message,
    ].filter(Boolean);
    return lines.join("\n");
  }, [values]);

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `Website enquiry from ${values.name || "a local business"}`,
  )}&body=${encodeURIComponent(summary)}`;

  const fallbackWhatsapp = `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(`Hi Apsollutions,\n\n${summary}`)}`;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setServerError("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        configured?: boolean;
        error?: string;
      };

      if (response.ok && data.ok) {
        setStatus("success");
        return;
      }

      if (response.status === 503 || data.configured === false) {
        setStatus("fallback");
        return;
      }

      setStatus("idle");
      setServerError(data.error ?? "Something went wrong. Please try again.");
    } catch {
      setStatus("idle");
      setServerError(
        "Couldn't reach the server. Send it on WhatsApp instead — it's faster anyway.",
      );
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-7 text-center card-shadow sm:p-9">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Check className="size-7" strokeWidth={3} aria-hidden />
        </span>
        <h2 className="mt-5 text-2xl font-semibold text-ink-900">
          Thanks{values.name ? `, ${values.name.split(" ")[0]}` : ""} — your
          enquiry is in.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">
          We reply {siteConfig.responseTime}. If it&apos;s urgent, call or
          WhatsApp us directly and we&apos;ll pick it up today.
        </p>
        <ul className="mx-auto mt-6 max-w-sm space-y-3 text-left">
          {[
            "We read your message and check your current website",
            "You get a reply with questions or a fixed proposal",
            "If it's a fit, we book a 30-minute call",
          ].map((item, index) => (
            <li key={item} className="flex items-start gap-3 text-sm text-ink-600">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[10px] font-bold text-brand-700">
                {index + 1}
              </span>
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-col justify-center gap-2 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-ink-200 px-4 py-2.5 text-sm font-semibold text-ink-800 hover:bg-ink-50"
          >
            <MessageCircle className="size-4 text-[#25D366]" aria-hidden />
            Message us on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setValues(initialValues);
              setStatus("idle");
            }}
            className="rounded-xl px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-ink-200 bg-white p-6 card-shadow sm:p-7"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-ink-900">
            Tell us about your business
          </h2>
          <p className="mt-1 text-xs text-ink-400">
            Takes about a minute. No obligation.
          </p>
        </div>
        <span className="hidden rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 sm:inline">
          Replies in ~12 hours
        </span>
      </div>

      {status === "fallback" ? (
        <div
          role="status"
          className="mt-5 rounded-xl border border-brand-200 bg-brand-50/70 p-4"
        >
          <p className="flex items-center gap-2 text-sm font-semibold text-brand-900">
            <Check className="size-4 text-brand-700" aria-hidden />
            Your details are ready — send them in one tap:
          </p>
          <p className="mt-1 text-[12px] leading-relaxed text-brand-900/70">
            Your email app or WhatsApp will open with the message already
            filled in. Nothing is lost.
          </p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <a
              href={mailtoHref}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand-700 px-3 py-2.5 text-[13px] font-semibold text-white hover:bg-brand-800"
            >
              <Mail className="size-4" aria-hidden />
              Open email
            </a>
            <a
              href={fallbackWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-3 py-2.5 text-[13px] font-semibold text-white hover:opacity-90"
            >
              <MessageCircle className="size-4" aria-hidden />
              WhatsApp instead
            </a>
          </div>
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-[12px] font-medium text-ink-700">
            Your name <span className="text-rose-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={`${inputClass} ${
              errors.name ? "border-rose-300" : "border-ink-200"
            }`}
            placeholder="Rohan Deshmukh"
          />
          {errors.name ? (
            <p id="name-error" className="mt-1.5 text-[11px] text-rose-600">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="business" className="mb-1.5 block text-[12px] font-medium text-ink-700">
            Business name
          </label>
          <input
            id="business"
            name="business"
            autoComplete="organization"
            value={values.business}
            onChange={(event) => update("business", event.target.value)}
            className={`${inputClass} border-ink-200`}
            placeholder="Cafe Aroma"
          />
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-[12px] font-medium text-ink-700">
            Phone / WhatsApp <span className="text-rose-500">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={`${inputClass} ${
              errors.phone ? "border-rose-300" : "border-ink-200"
            }`}
            placeholder="+91 9021664163"
          />
          {errors.phone ? (
            <p id="phone-error" className="mt-1.5 text-[11px] text-rose-600">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-[12px] font-medium text-ink-700">
            Email <span className="text-ink-400">(optional)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`${inputClass} ${
              errors.email ? "border-rose-300" : "border-ink-200"
            }`}
            placeholder="you@business.com"
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-[11px] text-rose-600">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="service" className="mb-1.5 block text-[12px] font-medium text-ink-700">
            What do you need?
          </label>
          <select
            id="service"
            name="service"
            value={values.service}
            onChange={(event) => update("service", event.target.value)}
            className={`${inputClass} border-ink-200`}
          >
            {services.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="budget" className="mb-1.5 block text-[12px] font-medium text-ink-700">
            Budget range
          </label>
          <select
            id="budget"
            name="budget"
            value={values.budget}
            onChange={(event) => update("budget", event.target.value)}
            className={`${inputClass} border-ink-200`}
          >
            {budgets.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-[12px] font-medium text-ink-700">
            What are you trying to fix? <span className="text-rose-500">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`${inputClass} resize-y ${
              errors.message ? "border-rose-300" : "border-ink-200"
            }`}
            placeholder="e.g. We have a cafe in Kothrud, take orders on paper and want a QR menu plus proper bills."
          />
          {errors.message ? (
            <p id="message-error" className="mt-1.5 text-[11px] text-rose-600">
              {errors.message}
            </p>
          ) : null}
        </div>

        {/* Honeypot */}
        <div className="hidden" aria-hidden>
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => update("website", event.target.value)}
          />
        </div>
      </div>

      {serverError ? (
        <p
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-lg bg-rose-50 px-3 py-2.5 text-[12px] text-rose-700"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          {serverError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-900/20 transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          <>
            <Send className="size-4" aria-hidden />
            Send enquiry
          </>
        )}
      </button>

      <p className="mt-3 text-center text-[11px] leading-relaxed text-ink-400">
        We reply {siteConfig.responseTime}. No newsletters, no spam, no
        follow-up calls you didn&apos;t ask for.
      </p>
    </form>
  );
}
