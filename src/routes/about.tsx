import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/restaurant/pages";
import { meta } from "@/components/restaurant/shared";
export const Route = createFileRoute("/about")({
  head: () =>
    meta(
      "Our story",
      "Discover the taste, quantity and traditional vegetarian food philosophy of Kavithafoodzone in Khammam.",
    ),
  component: AboutPage,
});
