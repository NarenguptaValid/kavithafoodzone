import { createFileRoute } from "@tanstack/react-router";
import { TimingsPage } from "@/components/restaurant/pages";
import { meta } from "@/components/restaurant/shared";
export const Route = createFileRoute("/timings")({
  head: () =>
    meta(
      "Tiffin timings",
      "Morning tiffins from 6 AM to 11 AM and evening/night tiffins from 4 PM to 9 PM at Kavithafoodzone.",
    ),
  component: TimingsPage,
});
