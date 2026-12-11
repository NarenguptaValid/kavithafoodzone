import { createFileRoute } from "@tanstack/react-router";
import { FutureServicesPage } from "@/components/restaurant/pages";
import { meta } from "@/components/restaurant/shared";
export const Route = createFileRoute("/future-services")({
  head: () =>
    meta(
      "Future services",
      "Upcoming delivery, WhatsApp contact and click-to-call at Kavithafoodzone. These services are not currently active.",
    ),
  component: FutureServicesPage,
});
