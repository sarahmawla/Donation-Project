import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { CreateCampaignForm } from "@/components/chainheart/forms/CreateCampaignForm";
import { useApp } from "@/lib/app-context";
import { useCreateCampaign } from "@/hooks/queries";
import type { CreateCampaignFormValues } from "@/schemas/campaign";

const defaultImg =
  "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80&auto=format&fit=crop";

export const Route = createFileRoute("/buat-campaign")({
  component: CreateCampaignPage,
});

function CreateCampaignPage() {
  const navigate = useNavigate();
  const { wallet } = useApp();
  const createCampaign = useCreateCampaign();

  const submit = async (values: CreateCampaignFormValues) => {
    if (!wallet) {
      toast.error("Hubungkan wallet untuk men-deploy kampanye");
      return;
    }
    toast.loading("Deploying smart contract ke Sepolia...", { id: "deploy" });
    try {
      const result = await createCampaign.mutateAsync({
        ...values,
        creatorWallet: wallet,
        image: values.image || defaultImg,
      });
      toast.success("Kampanye LIVE 🚀", {
        id: "deploy",
        description: "Sudah tampil di halaman Donasi.",
      });
      navigate({ to: "/kampanye/$id", params: { id: result.campaign.id } });
    } catch {
      toast.error("Gagal deploy kampanye", { id: "deploy" });
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pt-6">
      <header className="text-center">
        <Badge className="rounded-full glass text-navy mb-4 font-medium">
          <Sparkles className="h-3 w-3 mr-1" /> No-approval • Instant Live
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-bold text-navy">Buat Campaign Baru</h1>
        <p className="text-sm text-muted-foreground mt-2 max-w-xl mx-auto">
          Deploy smart contract donasi Anda sendiri. Begitu di-submit, kampanye langsung tayang
          publik dan siap menerima dukungan.
        </p>
      </header>

      <CreateCampaignForm loading={createCampaign.isPending} onSubmit={submit} />
    </div>
  );
}
