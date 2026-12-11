import { createFileRoute } from "@tanstack/react-router";
import { LocationPage } from "@/components/restaurant/pages";
import { meta } from "@/components/restaurant/shared";
export const Route = createFileRoute("/location")({
  head: () =>
    meta(
      "Find us in Khammam",
      "Find Kavithafoodzone in Ballepally, Khammam, Telangana. Verified map directions are coming soon.",
    ),
  component: LocationPage,
});
