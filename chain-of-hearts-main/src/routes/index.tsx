import { createFileRoute } from "@tanstack/react-router";
import { DonorDashboard } from "@/components/chainheart/DonorDashboard";

export const Route = createFileRoute("/")({
  component: DonorDashboard,
});
