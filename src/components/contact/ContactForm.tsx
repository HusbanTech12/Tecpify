"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { serviceOptions } from "@/lib/content";

type FormState = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
};

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.service) {
    errors.service = "Select a service of interest.";
  }

  if (!values.message.trim()) {
    errors.message = "Tell us a bit about your project.";
  } else if (values.message.trim().length < 20) {
    errors.message = "Please share at least 20 characters.";
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("loading");

    try {
      // Integration point: replace with your API route / form service.
      // Example: await fetch("/api/contact", { method: "POST", body: JSON.stringify(values) })
      await new Promise((resolve) => setTimeout(resolve, 700));
      setStatus("success");
      setValues(initialState);
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-3xl border border-[rgba(30,130,255,0.22)] bg-[rgba(7,21,43,0.65)] p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label="Name"
          error={errors.name}
          required
        >
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) =>
              setValues((current) => ({ ...current, name: event.target.value }))
            }
            className="field-input"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
        </Field>

        <Field id="email" label="Email" error={errors.email} required>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                email: event.target.value,
              }))
            }
            className="field-input"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
        </Field>
      </div>

      <Field id="company" label="Company (optional)">
        <input
          id="company"
          name="company"
          autoComplete="organization"
          value={values.company}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              company: event.target.value,
            }))
          }
          className="field-input"
        />
      </Field>

      <Field id="service" label="Service of interest" error={errors.service} required>
        <select
          id="service"
          name="service"
          value={values.service}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              service: event.target.value,
            }))
          }
          className="field-input"
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? "service-error" : undefined}
        >
          <option value="">Select a service</option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id="message"
        label="Project details / message"
        error={errors.message}
        required
      >
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              message: event.target.value,
            }))
          }
          className="field-input resize-y"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
      </Field>

      <div className="space-y-3">
        <Button type="submit" size="lg" disabled={status === "loading"}>
          {status === "loading" ? "Sending..." : "Send Message"}
        </Button>

        {status === "success" ? (
          <p className="text-sm text-[var(--color-cyan)]" role="status">
            Demo success state: your message was validated locally. Connect a
            backend or email service to deliver submissions.
          </p>
        ) : null}

        {status === "error" ? (
          <p className="text-sm text-red-300" role="alert">
            Something went wrong while preparing the demo submission. Please try
            again.
          </p>
        ) : null}

        {status === "idle" ? (
          <p className="text-xs text-[var(--color-muted)]">
            No email backend is configured yet. This form validates and shows a
            safe demo success state only.
          </p>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  required,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-[var(--color-text)]">
        {label}
        {required ? <span className="text-[var(--color-cyan)]"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-red-300" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
