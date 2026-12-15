import { redirect } from "next/navigation";

export const metadata = {
  title: "Our Work",
  description:
    "Selected live websites and digital projects built by Tecpify.",
};

export default function PortfolioPage() {
  redirect("/#work");
}
