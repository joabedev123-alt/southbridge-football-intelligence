"use client";

import { FormEvent, useMemo, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/config/site";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/components/AnalyticsConsent";

type Errors = Record<string, string>;

const empty = {
  club: "",
  name: "",
  role: "",
  email: "",
  whatsapp: "",
  position: "",
  ageMin: "",
  ageMax: "",
  foot: "any",
  market: "",
  traits: "",
  dealType: "",
  budget: "",
  salary: "",
  window: "",
  confidentialBudget: false,
  consent: false,
  website: "",
};

export function ClubForm({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [demo, setDemo] = useState(false);

  const demoMode = useMemo(
    () => siteConfig.integrations.demoMode,
    []
  );

  function validate(): Errors {
    const next: Errors = {};
    const required = [
      "club",
      "name",
      "role",
      "email",
      "position",
      "ageMin",
      "ageMax",
      "market",
      "traits",
      "dealType",
      "budget",
      "window",
    ] as const;

    for (const key of required) {
      if (!String(values[key]).trim()) next[key] = dict.clubForm.errors.required;
    }

    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = dict.clubForm.errors.email;
    }

    const min = Number(values.ageMin);
    const max = Number(values.ageMax);
    if (values.ageMin && (Number.isNaN(min) || min < 16 || min > 45)) {
      next.ageMin = dict.clubForm.errors.ageBounds;
    }
    if (values.ageMax && (Number.isNaN(max) || max < 16 || max > 45)) {
      next.ageMax = dict.clubForm.errors.ageBounds;
    }
    if (!next.ageMin && !next.ageMax && values.ageMin && values.ageMax && max < min) {
      next.ageMax = dict.clubForm.errors.ageRange;
    }
    if (!values.consent) next.consent = dict.clubForm.errors.consent;
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/club-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          ageMin: Number(values.ageMin),
          ageMax: Number(values.ageMax),
          locale,
        }),
      });
      const data = (await res.json()) as { ok: boolean; demo?: boolean };
      if (!res.ok || !data.ok) throw new Error("fail");
      setDemo(Boolean(data.demo));
      setStatus("success");
      trackEvent("scouting_request", {
        locale,
        position: values.position,
        market: values.market,
        demo: Boolean(data.demo),
      });
      setValues(empty);
      setErrors({});
    } catch {
      setStatus("error");
    }
  }

  function set<K extends keyof typeof empty>(key: K, value: (typeof empty)[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <section id="recruitment" className="section" style={{ background: "var(--color-graphite)" }}>
      <div className="container">
        <p className="eyebrow">{dict.clubForm.eyebrow}</p>
        <h2 className="section-title">{dict.clubForm.title}</h2>
        <p className="section-body">{dict.clubForm.intro}</p>

        <form className="form-card" onSubmit={onSubmit} noValidate style={{ marginTop: "1.5rem" }}>
          {(demoMode || demo) && status !== "success" ? (
            <div className="form-status form-status--demo">{dict.clubForm.demoNotice}</div>
          ) : null}

          <div className="form-section">
            <h3>{dict.clubForm.sections.identity}</h3>
            <div className="field">
              <label htmlFor="club">{dict.clubForm.fields.club}</label>
              <input id="club" value={values.club} onChange={(e) => set("club", e.target.value)} />
              {errors.club ? <span className="field-error">{errors.club}</span> : null}
            </div>
            <div className="field-row field-row--2">
              <div className="field">
                <label htmlFor="name">{dict.clubForm.fields.name}</label>
                <input id="name" value={values.name} onChange={(e) => set("name", e.target.value)} />
                {errors.name ? <span className="field-error">{errors.name}</span> : null}
              </div>
              <div className="field">
                <label htmlFor="role">{dict.clubForm.fields.role}</label>
                <input id="role" value={values.role} onChange={(e) => set("role", e.target.value)} />
                {errors.role ? <span className="field-error">{errors.role}</span> : null}
              </div>
            </div>
            <div className="field-row field-row--2">
              <div className="field">
                <label htmlFor="email">{dict.clubForm.fields.email}</label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => set("email", e.target.value)}
                />
                {errors.email ? <span className="field-error">{errors.email}</span> : null}
              </div>
              <div className="field">
                <label htmlFor="whatsapp">{dict.clubForm.fields.whatsapp}</label>
                <input
                  id="whatsapp"
                  value={values.whatsapp}
                  onChange={(e) => set("whatsapp", e.target.value)}
                  placeholder="+52"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>{dict.clubForm.sections.profile}</h3>
            <div className="field">
              <label htmlFor="position">{dict.clubForm.fields.position}</label>
              <select
                id="position"
                value={values.position}
                onChange={(e) => set("position", e.target.value)}
              >
                <option value="">—</option>
                {dict.clubForm.options.position.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.position ? <span className="field-error">{errors.position}</span> : null}
            </div>
            <div className="field-row field-row--2">
              <div className="field">
                <label htmlFor="ageMin">{dict.clubForm.fields.ageMin}</label>
                <input
                  id="ageMin"
                  inputMode="numeric"
                  value={values.ageMin}
                  onChange={(e) => set("ageMin", e.target.value)}
                />
                {errors.ageMin ? <span className="field-error">{errors.ageMin}</span> : null}
              </div>
              <div className="field">
                <label htmlFor="ageMax">{dict.clubForm.fields.ageMax}</label>
                <input
                  id="ageMax"
                  inputMode="numeric"
                  value={values.ageMax}
                  onChange={(e) => set("ageMax", e.target.value)}
                />
                {errors.ageMax ? <span className="field-error">{errors.ageMax}</span> : null}
              </div>
            </div>
            <fieldset className="field" style={{ border: 0, padding: 0 }}>
              <legend style={{ fontSize: "0.92rem", fontWeight: 600, color: "#243044" }}>
                {dict.clubForm.fields.foot}
              </legend>
              <div className="radio-row">
                {dict.clubForm.options.foot.map((opt) => (
                  <label key={opt.value}>
                    <input
                      type="radio"
                      name="foot"
                      checked={values.foot === opt.value}
                      onChange={() => set("foot", opt.value)}
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="field">
              <label htmlFor="market">{dict.clubForm.fields.market}</label>
              <select id="market" value={values.market} onChange={(e) => set("market", e.target.value)}>
                <option value="">—</option>
                {dict.clubForm.options.market.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.market ? <span className="field-error">{errors.market}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="traits">{dict.clubForm.fields.traits}</label>
              <textarea
                id="traits"
                value={values.traits}
                onChange={(e) => set("traits", e.target.value)}
              />
              {errors.traits ? <span className="field-error">{errors.traits}</span> : null}
            </div>
          </div>

          <div className="form-section">
            <h3>{dict.clubForm.sections.financial}</h3>
            <div className="field">
              <label htmlFor="dealType">{dict.clubForm.fields.dealType}</label>
              <select
                id="dealType"
                value={values.dealType}
                onChange={(e) => set("dealType", e.target.value)}
              >
                <option value="">—</option>
                {dict.clubForm.options.dealType.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.dealType ? <span className="field-error">{errors.dealType}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="budget">{dict.clubForm.fields.budget}</label>
              <select id="budget" value={values.budget} onChange={(e) => set("budget", e.target.value)}>
                <option value="">—</option>
                {dict.clubForm.options.budget.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.budget ? <span className="field-error">{errors.budget}</span> : null}
            </div>
            <div className="field-row field-row--2">
              <div className="field">
                <label htmlFor="salary">{dict.clubForm.fields.salary}</label>
                <input
                  id="salary"
                  value={values.salary}
                  onChange={(e) => set("salary", e.target.value)}
                  placeholder="USD"
                />
              </div>
              <div className="field">
                <label htmlFor="window">{dict.clubForm.fields.window}</label>
                <select
                  id="window"
                  value={values.window}
                  onChange={(e) => set("window", e.target.value)}
                >
                  <option value="">—</option>
                  {dict.clubForm.options.window.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {errors.window ? <span className="field-error">{errors.window}</span> : null}
              </div>
            </div>
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={values.confidentialBudget}
                onChange={(e) => set("confidentialBudget", e.target.checked)}
              />
              <span>{dict.clubForm.fields.confidentialBudget}</span>
            </label>
          </div>

          <div className="form-section">
            <h3>{dict.clubForm.sections.privacy}</h3>
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={values.consent}
                onChange={(e) => set("consent", e.target.checked)}
              />
              <span>{dict.clubForm.fields.consent}</span>
            </label>
            {errors.consent ? <span className="field-error">{errors.consent}</span> : null}
          </div>

          <div className="sr-only" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={(e) => set("website", e.target.value)}
            />
          </div>

          <button className="btn btn--primary btn--block" type="submit" disabled={status === "loading"}>
            {status === "loading" ? dict.common.loading : dict.clubForm.submit}
          </button>

          {status === "success" ? (
            <div className="form-status form-status--ok" role="status">
              {dict.clubForm.success}
              {demo ? ` ${dict.clubForm.demoNotice}` : null}
            </div>
          ) : null}
          {status === "error" && Object.keys(errors).length === 0 ? (
            <div className="form-status form-status--err" role="alert">
              {dict.clubForm.errors.generic}
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}
