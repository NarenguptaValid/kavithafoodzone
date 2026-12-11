import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/restaurant/pages";
import { meta } from "@/components/restaurant/shared";
export const Route = createFileRoute("/contact")({
  head: () =>
    meta(
      "Contact us",
      "Contact information for Kavithafoodzone. Owner-verified phone details are coming soon.",
    ),
  component: ContactPage,
});
