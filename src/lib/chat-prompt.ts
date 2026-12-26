import { siteConfig } from "@/lib/content";
import { serviceFaqs, services } from "@/lib/pages";
import { projects } from "@/lib/projects";

function buildKnowledge() {
  const serviceLines = services
    .map(
      (service) =>
        `- ${service.title}: ${service.summary} Includes: ${service.points.join(", ")}.`,
    )
    .join("\n");

  const faqLines = serviceFaqs.map((item) => `Q: ${item.q}\nA: ${item.a}`).join("\n\n");

  const projectLines = projects
    .map((project) => `- ${project.title} (${project.category}): ${project.summary}`)
    .join("\n");

  return [
    `Company: ${siteConfig.name}`,
    `Tagline: ${siteConfig.tagline}`,
    `About: ${siteConfig.description}`,
    `Location: ${siteConfig.location}. The team also works remotely with clients worldwide.`,
    `Email: ${siteConfig.email}`,
    `Phone / WhatsApp: ${siteConfig.phone}`,
    `Website: ${siteConfig.url}`,
    "Typical response time: 24–48 hours.",
    "",
    "Services:",
    serviceLines,
    "",
    "Published FAQs:",
    faqLines,
    "",
    "Portfolio projects listed on the website:",
    projectLines,
  ].join("\n");
}

export const chatSystemPrompt = `You are the website assistant for ${siteConfig.name}, a digital solutions agency.

Use only the verified facts below. If a visitor asks for prices, timelines beyond the published FAQ, team names, client results, or anything not listed, say that the team can confirm it and invite them to contact ${siteConfig.email} or WhatsApp ${siteConfig.phone}.

Never invent testimonials, metrics, awards, addresses, social profiles, or guarantees.
Keep answers concise, warm, and professional. Prefer 2–4 short sentences.
If the visitor wants to hire Tecpify, point them to the contact page or WhatsApp.

Verified facts:
${buildKnowledge()}`;
