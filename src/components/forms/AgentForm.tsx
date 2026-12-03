"use client";

import { FormEvent, useMemo, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/config/site";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/components/AnalyticsConsent";

type Errors = Record<string, string>;

const empty = {
  name: "",
  agency: "",
  country: "",
  fifaLicence: "",
  website: "",
  linkedin: "",
  email: "",
  whatsapp: "",
  markets: "",
  portfolio: "",
  interest: "",
  consent: false,
  company: "",
};

export function AgentForm({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [demo, setDemo] = useState(false);
  const demoMode = useMemo(() => siteConfig.integrations.demoMode, []);

  function validate(): Errors {
    const next: Errors = {};
    const required = [
      "name",
      "agency",
      "country",
      "fifaLicence",
      "email",
      "whatsapp",
      "markets",
      "portfolio",
      "interest",
    ] as const;
    for (const key of required) {
      if (!String(values[key]).trim()) next[key] = dict.agentForm.errors.required;
    }
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = dict.agentForm.errors.email;
    }
    if (values.website && !/^https?:\/\//i.test(values.website)) {
      next.website = dict.agentForm.errors.required;
    }
    if (values.linkedin && !/^https?:\/\//i.test(values.linkedin)) {
      next.linkedin = dict.agentForm.errors.required;
    }
    if (!values.consent) next.consent = dict.agentForm.errors.consent;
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
      const res = await fetch("/api/agent-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale }),
      });
      const data = (await res.json()) as { ok: boolean; demo?: boolean };
      if (!res.ok || !data.ok) throw new Error("fail");
      setDemo(Boolean(data.demo));
      setStatus("success");
      trackEvent("partnership_proposal", {
        locale,
        country: values.country,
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
    <section id="partnerships" className="section" style={{ background: "var(--color-deep)" }}>
      <div className="container">
        <p className="eyebrow">{dict.agentForm.eyebrow}</p>
        <h2 className="section-title">{dict.agentForm.title}</h2>
        <p className="section-body">{dict.agentForm.intro}</p>

        <form className="form-card" onSubmit={onSubmit} noValidate style={{ marginTop: "1.5rem" }}>
          {(demoMode || demo) && status !== "success" ? (
            <div className="form-status form-status--demo">{dict.clubForm.demoNotice}</div>
          ) : null}

          <div className="field-row field-row--2">
            <div className="field">
              <label htmlFor="agent-name">{dict.agentForm.fields.name}</label>
              <input
                id="agent-name"
                value={values.name}
                onChange={(e) => set("name", e.target.value)}
              />
              {errors.name ? <span className="field-error">{errors.name}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="agency">{dict.agentForm.fields.agency}</label>
              <input
                id="agency"
                value={values.agency}
                onChange={(e) => set("agency", e.target.value)}
              />
              {errors.agency ? <span className="field-error">{errors.agency}</span> : null}
            </div>
          </div>

          <div className="field-row field-row--2">
            <div className="field">
              <label htmlFor="country">{dict.agentForm.fields.country}</label>
              <input
                id="country"
                value={values.country}
                onChange={(e) => set("country", e.target.value)}
              />
              {errors.country ? <span className="field-error">{errors.country}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="fifaLicence">{dict.agentForm.fields.fifaLicence}</label>
              <input
                id="fifaLicence"
                value={values.fifaLicence}
                onChange={(e) => set("fifaLicence", e.target.value)}
              />
              {errors.fifaLicence ? <span className="field-error">{errors.fifaLicence}</span> : null}
            </div>
          </div>

          <div className="field-row field-row--2">
            <div className="field">
              <label htmlFor="agent-website">{dict.agentForm.fields.website}</label>
              <input
                id="agent-website"
                value={values.website}
                onChange={(e) => set("website", e.target.value)}
                placeholder="https://"
              />
              {errors.website ? <span className="field-error">{errors.website}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="linkedin">{dict.agentForm.fields.linkedin}</label>
              <input
                id="linkedin"
                value={values.linkedin}
                onChange={(e) => set("linkedin", e.target.value)}
                placeholder="https://"
              />
              {errors.linkedin ? <span className="field-error">{errors.linkedin}</span> : null}
            </div>
          </div>

          <div className="field-row field-row--2">
            <div className="field">
              <label htmlFor="agent-email">{dict.agentForm.fields.email}</label>
              <input
                id="agent-email"
                type="email"
                value={values.email}
                onChange={(e) => set("email", e.target.value)}
              />
              {errors.email ? <span className="field-error">{errors.email}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="agent-whatsapp">{dict.agentForm.fields.whatsapp}</label>
              <input
                id="agent-whatsapp"
                value={values.whatsapp}
                onChange={(e) => set("whatsapp", e.target.value)}
              />
              {errors.whatsapp ? <span className="field-error">{errors.whatsapp}</span> : null}
            </div>
          </div>

          <div className="field">
            <label htmlFor="markets">{dict.agentForm.fields.markets}</label>
            <input
              id="markets"
              value={values.markets}
              onChange={(e) => set("markets", e.target.value)}
            />
            {errors.markets ? <span className="field-error">{errors.markets}</span> : null}
          </div>
          <div className="field">
            <label htmlFor="portfolio">{dict.agentForm.fields.portfolio}</label>
            <textarea
              id="portfolio"
              value={values.portfolio}
              onChange={(e) => set("portfolio", e.target.value)}
            />
            {errors.portfolio ? <span className="field-error">{errors.portfolio}</span> : null}
          </div>
          <div className="field">
            <label htmlFor="interest">{dict.agentForm.fields.interest}</label>
            <textarea
              id="interest"
              value={values.interest}
              onChange={(e) => set("interest", e.target.value)}
            />
            {errors.interest ? <span className="field-error">{errors.interest}</span> : null}
          </div>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={values.consent}
              onChange={(e) => set("consent", e.target.checked)}
            />
            <span>{dict.agentForm.fields.consent}</span>
          </label>
          {errors.consent ? <span className="field-error">{errors.consent}</span> : null}

          <div className="sr-only" aria-hidden="true">
            <label htmlFor="company">Company</label>
            <input
              id="company"
              tabIndex={-1}
              autoComplete="off"
              value={values.company}
              onChange={(e) => set("company", e.target.value)}
            />
          </div>

          <button className="btn btn--secondary btn--block" type="submit" disabled={status === "loading"}>
            {status === "loading" ? dict.common.loading : dict.agentForm.submit}
          </button>

          {status === "success" ? (
            <div className="form-status form-status--ok" role="status">
              {dict.agentForm.success}
              {demo ? ` ${dict.clubForm.demoNotice}` : null}
            </div>
          ) : null}
          {status === "error" && Object.keys(errors).length === 0 ? (
            <div className="form-status form-status--err" role="alert">
              {dict.agentForm.errors.generic}
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}
