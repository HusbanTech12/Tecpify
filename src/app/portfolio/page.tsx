import { redirect } from "next/navigation";

export const metadata = {
  title: "Our Work",
  description:
    "Selected demonstration concepts showcasing Tecpify capabilities.",
};

export default function PortfolioPage() {
  redirect("/#work");
}
