import { redirect } from "next/navigation";

export const metadata = {
  title: "Contact",
  description: "Start a project with Tecpify. We typically respond within 24–48 hours.",
};

export default function ContactPage() {
  redirect("/#contact");
}
