"use client";

import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { siteConfig } from "@/lib/content";

type Status = { type: "ok" | "warn" | "err"; message: string } | null;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ALLOWED_SERVICES = new Set(["web-development", "seo", "video", "social", "other"]);

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const searchParams = useSearchParams();
  const queried = searchParams.get("service") || defaultService;
  const initialService = ALLOWED_SERVICES.has(queried) ? queried : "";
  const [status, setStatus] = useState<Status>(null);
  const [pending, setPending] = useState(false);
  const [invalid, setInvalid] = useState<Record<string, boolean>>({});
  const [service, setService] = useState(initialService);

  const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "";
  const endpoint = useMemo(
    () => process.env.NEXT_PUBLIC_FORM_ENDPOINT || "/api/contact",
    [],
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (String(data.get("_gotcha") || "").trim()) return;

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company = String(data.get("company") || "").trim();
    const serviceValue = String(data.get("service") || "").trim();
    const serviceSelect = form.elements.namedItem("service") as HTMLSelectElement;
    const service = serviceSelect?.selectedOptions[0]?.text || serviceValue;
    const budget = String(data.get("budget") || "").trim() || "Not specified";
    const details = String(data.get("details") || "").trim();

    const nextInvalid = {
      name: name.length < 2,
      email: !EMAIL_RE.test(email),
      service: !serviceValue,
      details: details.length < 10,
    };
    setInvalid(nextInvalid);

    if (Object.values(nextInvalid).some(Boolean)) {
      setStatus({
        type: "err",
        message: "Please complete the highlighted fields before sending.",
      });
      return;
    }

    const payload = { name, email, company, service, budget, details };
    const mailtoSubject = encodeURIComponent(
      `Project Inquiry — ${service}${company ? ` — ${company}` : ""}`,
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company || "—"}\nService: ${service}\nBudget: ${budget}\n\nProject Details:\n${details}`,
    );
    const openMailto = () => {
      window.location.href = `mailto:${siteConfig.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    };

    setPending(true);
    setStatus({ type: "ok", message: "Sending your inquiry…" });

    try {
      const body = web3Key
        ? {
            access_key: web3Key,
            subject: `Project Inquiry — ${service}${company ? ` — ${company}` : ""}`,
            from_name: name,
            email,
            replyto: email,
            name,
            company: company || "—",
            service,
            budget,
            message: details,
            details,
          }
        : payload;

      const res = await fetch(web3Key ? "https://api.web3forms.com/submit" : endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(body),
      });
      const result = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        success?: boolean | string;
        fallback?: string;
        error?: string;
        message?: string;
      };
      const delivered =
        result.ok === true || result.success === true || result.success === "true";

      if (delivered) {
        setStatus({
          type: "ok",
          message: `Thank you, ${name}. Your inquiry has been sent to ${siteConfig.email} — we'll get back to you within 24–48 hours.`,
        });
        form.reset();
        setService("");
        setInvalid({});
      } else if (result.fallback === "mailto") {
        openMailto();
        setStatus({
          type: "ok",
          message: `Opening your email app to send this inquiry to ${siteConfig.email}.`,
        });
      } else {
        throw new Error(result.error || result.message || "Unable to send");
      }
    } catch {
      openMailto();
      setStatus({
        type: "warn",
        message: `We opened your email app with the inquiry for ${siteConfig.email}.`,
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="contact-form" id="contactForm" data-form-usable="true" noValidate onSubmit={onSubmit}>
      <div className="form-row">
        <div className={`field${invalid.name ? " invalid" : ""}`}>
          <label htmlFor="f-name">
            Full Name <b>*</b>
          </label>
          <input id="f-name" name="name" type="text" placeholder="Your name" autoComplete="name" required />
          <small className="f-err">Please enter your full name.</small>
        </div>
        <div className={`field${invalid.email ? " invalid" : ""}`}>
          <label htmlFor="f-email">
            Email Address <b>*</b>
          </label>
          <input id="f-email" name="email" type="email" placeholder="you@company.com" autoComplete="email" required />
          <small className="f-err">Please enter a valid email address.</small>
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="f-company">Company Name</label>
          <input id="f-company" name="company" type="text" placeholder="Company Ltd." autoComplete="organization" />
        </div>
        <div className={`field${invalid.service ? " invalid" : ""}`}>
          <label htmlFor="f-service">
            Select a Service <b>*</b>
          </label>
          <select
            id="f-service"
            name="service"
            required
            value={service}
            onChange={(event) => setService(event.target.value)}
          >
            <option value="" disabled>
              Choose a service
            </option>
            <option value="web-development">Web Development</option>
            <option value="seo">SEO Optimization</option>
            <option value="video">Video Editing & Production</option>
            <option value="social">Social Media Marketing</option>
            <option value="other">Other / Not sure yet</option>
          </select>
          <small className="f-err">Please select a service.</small>
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-budget">Project Budget</label>
        <select id="f-budget" name="budget" defaultValue="">
          <option value="" disabled>
            Select a range (optional)
          </option>
          <option>Under $500</option>
          <option>$500 – $1,000</option>
          <option>$1,000 – $5,000</option>
          <option>$5,000+</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div className={`field${invalid.details ? " invalid" : ""}`}>
        <label htmlFor="f-details">
          Project Details <b>*</b>
        </label>
        <textarea
          id="f-details"
          name="details"
          placeholder="Tell us about your project, goals, and timeline..."
          required
        ></textarea>
        <small className="f-err">Please share a few details (at least 10 characters).</small>
      </div>
      <div className="hp-field" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button className="btn btn-primary form-submit" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send Project Inquiry"}
      </button>
      {status ? (
        <div className={`form-status show ${status.type}`} role="status" aria-live="polite">
          {status.message}
        </div>
      ) : (
        <div className="form-status" role="status" aria-live="polite"></div>
      )}
    </form>
  );
}
