import { redirect } from "next/navigation";

export const metadata = {
  title: "Testimonials",
  description: "Client stories and feedback for Tecpify.",
};

export default function TestimonialsPage() {
  redirect("/#testimonials");
}
