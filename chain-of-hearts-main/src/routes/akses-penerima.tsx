import { createFileRoute } from "@tanstack/react-router";
import { BeneficiaryDashboard } from "@/components/chainheart/BeneficiaryDashboard";

export const Route = createFileRoute("/akses-penerima")({
  component: BeneficiaryDashboard,
});
