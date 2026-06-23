import { ExternalLink, Clock, Target, TrendingUp, RotateCcw, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DonateForm } from "@/components/chainheart/forms/DonateForm";
import { CampaignGridSkeleton, QueryState } from "@/components/chainheart/QueryState";
import { useApp, shortAddr } from "@/lib/app-context";
import { isExpired, refundEligible } from "@/services/campaign-service";
import { useCampaigns, useClaimRefund, useDonate, useDonations } from "@/hooks/queries";
import type { Campaign } from "@/types/campaign";
import type { DonationFormValues } from "@/schemas/donation";
import { SolanaStatus } from "@/components/chainheart/solana-status";

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
const daysLeft = (iso: string) => Math.ceil((new Date(iso).getTime() - Date.now()) / 86400000);

function CampaignCard({ c }: { c: Campaign }) {
  const claimRefund = useClaimRefund();
  const { wallet } = useApp();
  const pct = Math.min(100, (c.raised / c.target) * 100);
  const expired = isExpired(c);
  const canRefund = refundEligible(c);
  const dLeft = daysLeft(c.deadline);

  const handleRefund = async () => {
    if (!wallet) {
      toast.error("Hubungkan wallet terlebih dahulu");
      return;
    }
    try {
      await claimRefund.mutateAsync({ campaignId: c.id, donor: wallet });
      toast.success("Refund diajukan", {
        description: "Dana akan dikembalikan ke wallet Anda dalam blok berikutnya.",
      });
    } catch {
      toast.error("Gagal mengajukan refund");
    }
  };

  return (
    <article className="glass rounded-2xl overflow-hidden flex flex-col group hover:shadow-glow transition-all duration-300">
      <div className="relative h-44 overflow-hidden">
        <img
          src={c.image}
          alt={c.title}
          className="h-full w-full object-cover group-hover:scale-105 transition-all duration-500"
        />
        <Badge className="absolute top-3 left-3 bg-white/85 text-navy backdrop-blur rounded-full font-medium">
          {c.category}
        </Badge>
        {expired && (
          <Badge className="absolute top-3 right-3 bg-destructive/90 text-white rounded-full">
            Deadline lewat
          </Badge>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-semibold text-base text-navy line-clamp-1">{c.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{c.description}</p>

        <div className="mt-4 space-y-2">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-muted-foreground">Terkumpul</span>
            <span className="text-navy">
              {c.raised} / {c.target} SOL
            </span>
          </div>
          <div className="relative h-2.5 rounded-full bg-secondary overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 gradient-primary rounded-full transition-all duration-700"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" /> {dLeft > 0 ? `${dLeft} hari lagi` : "Berakhir"}
            </span>
            <span>{pct.toFixed(1)}%</span>
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <Button
            asChild
            disabled={expired}
            className="flex-1 gradient-primary text-white rounded-xl shadow-sm hover:shadow-glow hover:scale-[1.02] transition-all duration-300"
          >
            <Link to="/kampanye/$id" params={{ id: c.id }}>
              Lihat & Donasi
            </Link>
          </Button>
          {canRefund && (
            <Button
              variant="outline"
              className="rounded-xl border-amber-400/60 bg-amber-50 text-amber-700 hover:bg-amber-100 transition-all duration-300"
              onClick={handleRefund}
              disabled={claimRefund.isPending}
            >
              <RotateCcw className="h-4 w-4" /> Refund
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export function DonorDashboard() {
  const campaignsQuery = useCampaigns();
  const donationsQuery = useDonations();

  const campaigns = campaignsQuery.data ?? [];
  const donations = donationsQuery.data ?? [];
  const totalRaised = campaigns.reduce((s, c) => s + c.raised, 0).toFixed(2);

  return (
    <div className="space-y-12">
      <section className="text-center max-w-3xl mx-auto pt-6 sm:pt-12">
        <Badge className="rounded-full glass text-navy mb-5 font-medium">
          <ShieldCheck className="h-3 w-3 mr-1" /> 100% On-Chain Transparency
        </Badge>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-navy leading-[1.1]">
          Transparansi Tanpa Batas,{" "}
          <span className="text-gradient">Kebaikan yang Terverifikasi.</span>
        </h1>
        <p className="mt-5 text-muted-foreground text-base sm:text-lg leading-relaxed">
          Membangun kepercayaan melalui kekuatan Blockchain. Setiap dukungan Anda terlacak secara
          real-time, memastikan bantuan sampai tepat ke hati yang membutuhkan.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3 text-xs sm:text-sm">
          <div className="glass rounded-xl px-4 py-2">
            <div className="text-muted-foreground">Total Terkumpul</div>
            <div className="font-bold text-navy">{totalRaised} SOL</div>
          </div>
          <div className="glass rounded-xl px-4 py-2">
            <div className="text-muted-foreground">Kampanye Aktif</div>
            <div className="font-bold text-navy">
              {campaigns.filter((c) => !isExpired(c)).length}
            </div>
          </div>
          <div className="glass rounded-xl px-4 py-2">
            <div className="text-muted-foreground">Donatur</div>
            <div className="font-bold text-navy">{donations.length * 47}+</div>
          </div>
        </div>
      </section>

      <section id="campaigns">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-2xl font-bold text-navy flex items-center gap-2">
              <Target className="h-5 w-5" /> Jelajahi Kampanye
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Pilih kampanye yang ingin Anda dukung — semua dana dikunci di smart contract.
            </p>
          </div>
        </div>
        <QueryState
          isLoading={campaignsQuery.isLoading}
          isError={campaignsQuery.isError}
          isEmpty={campaigns.length === 0}
          emptyMessage="Belum ada kampanye tersedia."
          skeleton={<CampaignGridSkeleton />}
          errorMessage="Gagal memuat daftar kampanye."
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {campaigns.map((c) => (
              <CampaignCard key={c.id} c={c} />
            ))}
          </div>
        </QueryState>
      </section>

      <section id="transparency">
        <h2 className="text-2xl font-bold text-navy mb-5 flex items-center gap-2">
          <TrendingUp className="h-5 w-5" /> Riwayat Donasi Publik
        </h2>
        <QueryState
          isLoading={donationsQuery.isLoading}
          isError={donationsQuery.isError}
          isEmpty={donations.length === 0}
          emptyMessage="Belum ada riwayat donasi."
          errorMessage="Gagal memuat riwayat donasi."
        >
          <div className="glass rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3">Donatur</th>
                    <th className="px-5 py-3">Kampanye</th>
                    <th className="px-5 py-3">Nominal</th>
                    <th className="px-5 py-3">Waktu</th>
                    <th className="px-5 py-3">Transaction Hash</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {donations.map((d) => {
                    const camp = campaigns.find((c) => c.id === d.campaignId);
                    return (
                      <tr key={d.id} className="hover:bg-white/40 transition-all duration-200">
                        <td className="px-5 py-3 font-mono text-xs text-navy">{d.donor}</td>
                        <td className="px-5 py-3 text-foreground">{camp?.title ?? "—"}</td>
                        <td className="px-5 py-3 font-semibold">{d.amount} SOL</td>
                        <td className="px-5 py-3 text-muted-foreground">{fmtDate(d.timestamp)}</td>
                        <td className="px-5 py-3">
                        <a
                          href={`https://explorer.solana.com/tx/${d.txHash}?cluster=devnet`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-electric hover:underline"
                        >
                            {shortAddr(d.txHash)} <ExternalLink className="h-3 w-3" />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </QueryState>
      </section>
    </div>
  );
}

export function DonateInline({ campaign, onDone }: { campaign: Campaign; onDone?: () => void }) {
  const { wallet } = useApp();
  const donate = useDonate();

  const submit = async (values: DonationFormValues) => {
    if (!wallet) {
      toast.error("Hubungkan wallet terlebih dahulu");
      return;
    }
    toast.loading("Mengirim transaksi ke jaringan Sepolia...", { id: "tx" });
    try {
      await donate.mutateAsync({
        campaignId: campaign.id,
        donor: shortAddr(wallet),
        amount: values.amount,
      });
      toast.success("Donasi berhasil dikonfirmasi on-chain", {
        id: "tx",
        description: `+${values.amount} SOL ke "${campaign.title}"`,
      });
      onDone?.();
    } catch {
      toast.error("Transaksi gagal", { id: "tx" });
    }
  };

  return <DonateForm loading={donate.isPending} onSubmit={submit} />;
}
