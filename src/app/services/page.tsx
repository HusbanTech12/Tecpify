import { redirect } from "next/navigation";

export const metadata = {
  title: "Services",
  description:
    "Web development, SEO, video production, social media marketing, business automation, and digital solutions from Tecpify.",
};

export default function ServicesPage() {
  redirect("/#services");
}
