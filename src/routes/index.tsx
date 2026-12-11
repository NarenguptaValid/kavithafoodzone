import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/restaurant/pages";
import { meta } from "@/components/restaurant/shared";
export const Route = createFileRoute("/")({
  head: () =>
    meta(
      "Traditional food. Generous hearts.",
      "Kavithafoodzone is a 100% pure vegetarian restaurant in Ballepally, Khammam. Traditional flavours, generous portions and warm hospitality.",
    ),
  component: HomePage,
});
