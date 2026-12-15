import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/content";

type ContactPayload = {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  budget?: string;
  details?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isNonEmptyString(value: unknown, min = 1): value is string {
  return typeof value === "string" && value.trim().length >= min;
}

function buildMessage(
  data: Required<Pick<ContactPayload, "name" | "email" | "service" | "details">> & ContactPayload,
) {
  return [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company || "—"}`,
    `Service: ${data.service}`,
    `Budget: ${data.budget || "Not specified"}`,
    "",
    "Project Details:",
    data.details,
  ].join("\n");
}

async function sendWithResend(opts: {
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  apiKey: string;
}) {
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Tecpify Website <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${opts.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [opts.to],
      reply_to: opts.replyTo,
      subject: opts.subject,
      text: opts.text,
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Resend failed (${res.status}): ${body.slice(0, 200)}`);
  }
}

async function sendWithWeb3Forms(opts: {
  accessKey: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  fields: Record<string, string>;
}) {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: opts.accessKey,
      subject: opts.subject,
      from_name: "Tecpify Website",
      email: opts.replyTo,
      replyto: opts.replyTo,
      to: opts.to,
      message: opts.text,
      ...opts.fields,
    }),
  });

  const payload = (await res.json().catch(() => ({}))) as {
    success?: boolean;
    message?: string;
  };

  if (!res.ok || payload.success === false) {
    throw new Error(payload.message || `Web3Forms failed (${res.status})`);
  }
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const company = payload.company?.trim() ?? "";
  const service = payload.service?.trim() ?? "";
  const budget = payload.budget?.trim() ?? "";
  const details = payload.details?.trim() ?? "";

  if (
    !isNonEmptyString(name, 2) ||
    !EMAIL_RE.test(email) ||
    !isNonEmptyString(service) ||
    !isNonEmptyString(details, 10)
  ) {
    return NextResponse.json({ ok: false, error: "Please complete all required fields." }, { status: 400 });
  }

  const to = process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email;
  const subject = `Project Inquiry — ${service}${company ? ` — ${company}` : ""}`;
  const text = buildMessage({ name, email, company, service, budget, details });
  const fields = {
    name,
    email,
    company: company || "—",
    service,
    budget: budget || "Not specified",
    details,
  };

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY?.trim();

  // No mail provider configured yet — tell the client to use mailto:connect@tecpify.com
  if (!resendKey && !web3Key) {
    return NextResponse.json({
      ok: false,
      fallback: "mailto",
      to,
      error: `Email delivery is not configured yet. Please email ${to} directly.`,
    });
  }

  try {
    if (resendKey) {
      await sendWithResend({ to, replyTo: email, subject, text, apiKey: resendKey });
    } else if (web3Key) {
      await sendWithWeb3Forms({
        accessKey: web3Key,
        to,
        replyTo: email,
        subject,
        text,
        fields,
      });
    }

    return NextResponse.json({ ok: true, to });
  } catch (error) {
    console.error("[contact]", error);
    return NextResponse.json(
      {
        ok: false,
        fallback: "mailto",
        to,
        error: `Unable to deliver your inquiry. Please email ${to} directly.`,
      },
      { status: 502 },
    );
  }
}
