import { createFileRoute } from "@tanstack/react-router";
import { ReviewsPage } from "@/components/restaurant/pages";
import { meta } from "@/components/restaurant/shared";
export const Route = createFileRoute("/reviews")({
  head: () =>
    meta(
      "Ratings",
      "Customer experiences at Kavithafoodzone. Verified reviews and ratings will be added when available.",
    ),
  component: ReviewsPage,
});
