import { redirect } from "next/navigation";

export const metadata = {
  title: "About",
  description:
    "Tecpify is a digital solutions agency helping businesses innovate, automate, and grow.",
};

export default function AboutPage() {
  redirect("/#about");
}
