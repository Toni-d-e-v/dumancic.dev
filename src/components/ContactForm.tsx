"use client";

import { useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { calendarLink, contactEmail, contactOptions } from "@/content/site";
import type { Ui } from "@/content/ui";

type Field = "name" | "email" | "details";
type Status = "idle" | "sending" | "sent" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Field, v: string, t: Ui["form"]): string {
  if (f === "name") return v.trim() ? "" : t.errName;
  if (f === "email") return EMAIL_RE.test(v.trim()) ? "" : t.errEmail;
  return v.trim().length >= 10 ? "" : t.errDetails;
}

function Chips({
  legend,
  hint,
  options,
  labels,
  selected,
  onToggle,
}: {
  legend: string;
  hint?: string;
  options: string[];
  labels: string[];
  selected: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <fieldset className="cf-group">
      <legend>
        {legend}
        {hint && <span>{hint}</span>}
      </legend>
      <div className="cf-chips">
        {options.map((o, i) => (
          <button key={o} type="button" className="cf-chip" aria-pressed={selected.includes(o)} onClick={() => onToggle(o)}>
            {labels[i]}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
  labels,
  optional,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  labels: string[];
  optional: string;
}) {
  return (
    <label className={`cf-select${value ? " has-value" : ""}`}>
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{label} · {optional}</option>
        {options.map((o, i) => (
          <option key={o} value={o}>
            {labels[i]}
          </option>
        ))}
      </select>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </label>
  );
}

/** Na server uvijek idu engleske vrijednosti iz contactOptions; prevedene su samo oznake. */
export function ContactForm({ t }: { t: Ui["form"] }) {
  const started = useRef(Date.now());
  const [values, setValues] = useState({ name: "", email: "", details: "" });
  const [company, setCompany] = useState("");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [types, setTypes] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const set = (f: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const v = e.target.value;
    setValues((s) => ({ ...s, [f]: v }));
    // greška nestaje čim je polje ispravno, a ne pojavljuje se dok korisnik tek tipka
    if (errors[f] && !validate(f, v, t)) setErrors((s) => ({ ...s, [f]: "" }));
  };
  const blur = (f: Field) => () => {
    if (values[f]) setErrors((s) => ({ ...s, [f]: validate(f, values[f], t) }));
  };

  // obična funkcija, ne komponenta: komponenta definirana ovdje bi se
  // remountala na svako slovo i input bi gubio fokus
  const field = (name: "name" | "email", rest: React.InputHTMLAttributes<HTMLInputElement>) => (
    <label className="cf-field">
      <input
        name={name}
        aria-label={rest.placeholder}
        value={values[name]}
        onChange={set(name)}
        onBlur={blur(name)}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `cf-err-${name}` : undefined}
        {...rest}
      />
      {errors[name] && <em id={`cf-err-${name}`}>{errors[name]}</em>}
    </label>
  );

  const toggleType = (v: string) => setTypes((t) => (t.includes(v) ? t.filter((x) => x !== v) : [...t, v]));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = {
      name: validate("name", values.name, t),
      email: validate("email", values.email, t),
      details: validate("details", values.details, t),
    };
    setErrors(next);
    const first = (Object.keys(next) as Field[]).find((k) => next[k]);
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          company,
          type: types,
          budget,
          timeline,
          website: (e.currentTarget.elements.namedItem("website") as HTMLInputElement)?.value ?? "",
          elapsed: Date.now() - started.current,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      track("contact_form_sent", { types: types.join(",") || "none", budget: budget || "none" });
    } catch {
      setStatus("error");
    }
  }

  const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(
    [
      types.length ? `Project: ${types.join(", ")}` : "",
      budget ? `Budget: ${budget}` : "",
      timeline ? `Timeline: ${timeline}` : "",
    ]
      .filter(Boolean)
      .concat(["", values.details])
      .join("\n"),
  )}`;

  if (status === "sent") {
    const [before, after] = t.reply.split("{email}");
    return (
      <div className="cf-card cf-done" role="status" aria-live="polite">
        <span className="cf-done-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h2>{t.thanks}</h2>
        <p>
          {before}
          <strong>{values.email.trim()}</strong>
          {after}
        </p>
        <div className="cf-done-alt">
          <span>{t.rather}</span>
          <a href={calendarLink} target="_blank" rel="noopener noreferrer" className="cf-submit cf-submit--inline dd-btn-accent">
            {t.book}
          </a>
        </div>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form className="cf-card" onSubmit={submit} noValidate aria-busy={sending}>
      <div className="cf-head">
        <h2>{t.title}</h2>
        <p>{t.sub}</p>
      </div>

      <Chips legend={t.what} options={contactOptions.type} labels={t.types} selected={types} onToggle={toggleType} />

      <div className="cf-row">
        {field("name", { placeholder: t.name, autoComplete: "name" })}
        {field("email", { placeholder: t.email, type: "email", inputMode: "email", autoComplete: "email" })}
      </div>

      <label className="cf-field">
        <input
          name="company"
          aria-label={t.company}
          placeholder={t.company}
          autoComplete="organization"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </label>

      <label className="cf-field">
        <textarea
          name="details"
          rows={3}
          placeholder={t.details}
          aria-label={t.details}
          value={values.details}
          onChange={set("details")}
          onBlur={blur("details")}
          aria-invalid={!!errors.details}
          aria-describedby={errors.details ? "cf-err-details" : undefined}
        />
        {errors.details && <em id="cf-err-details">{errors.details}</em>}
      </label>

      <div className="cf-row">
        <Select label={t.budget} value={budget} onChange={setBudget} options={contactOptions.budget} labels={t.budgets} optional={t.optional} />
        <Select label={t.timeline} value={timeline} onChange={setTimeline} options={contactOptions.timeline} labels={t.timelines} optional={t.optional} />
      </div>

      {/* zamka za botove: ljudi ovo polje ne vide */}
      <input name="website" tabIndex={-1} autoComplete="off" className="cf-hp" aria-hidden="true" />

      {status === "error" && (
        <p className="cf-error" role="alert">
          {t.fail}{" "}
          <a href={mailto}>{t.failLink}</a>.
        </p>
      )}

      <button type="submit" className="cf-submit dd-btn-accent" disabled={sending}>
        {sending ? (
          <>
            <span className="cf-spinner" aria-hidden="true" /> {t.sending}
          </>
        ) : (
          <>
            {t.send} <span aria-hidden="true">→</span>
          </>
        )}
      </button>
      <p className="cf-foot">
        {t.prefer} <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
      </p>
    </form>
  );
}
