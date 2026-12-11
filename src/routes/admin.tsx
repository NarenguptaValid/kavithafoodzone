import { createFileRoute } from "@tanstack/react-router";
import { AdminPage } from "@/components/restaurant/admin";
import { meta } from "@/components/restaurant/shared";
export const Route = createFileRoute("/admin")({
  head: () =>
    meta(
      "Owner workspace preview",
      "Kavithafoodzone content-management frontend preview. Real owner authentication and publishing are not connected.",
    ),
  component: AdminPage,
});
