import { createFileRoute } from "@tanstack/react-router";
import { MenuPage } from "@/components/restaurant/pages";
import { meta } from "@/components/restaurant/shared";
export const Route = createFileRoute("/menu")({
  head: () =>
    meta(
      "Items available",
      "Morning and evening/night vegetarian tiffins at Kavithafoodzone. Confirmed tiffin items and prices are coming soon.",
    ),
  component: MenuPage,
});
