import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  Clock,
  ExternalLink,
  ShieldCheck,
  FileImage,
  Users,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DonateInline } from "@/components/chainheart/DonorDashboard";
import { CampaignGridSkeleton, QueryState } from "@/components/chainheart/QueryState";
import { shortAddr } from "@/lib/app-context";
import { isExpired } from "@/services/campaign-service";
import { useCampaign, useDonationsByCampaign, useReportsByCampaign } from "@/hooks/queries";

export const Route = createFileRoute("/kampanye/$id")({
  component: CampaignDetailPage,
  notFoundComponent: () => (
    <div className="text-center py-20">
      <h2 className="text-xl font-bold text-navy">Kampanye tidak ditemukan</h2>
      <Link to="/" className="text-electric hover:underline text-sm mt-2 inline-block">
        ← Kembali ke Donasi
      </Link>
    </div>
  ),
});

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });

function CampaignDetailPage() {
  const { id } = Route.useParams();
  const campaignQuery = useCampaign(id);
  const donationsQuery = useDonationsByCampaign(id);
  const reportsQuery = useReportsByCampaign(id);

  const isLoading = campaignQuery.isLoading || donationsQuery.isLoading || reportsQuery.isLoading;
  const isError = campaignQuery.isError || donationsQuery.isError || reportsQuery.isError;

  const c = campaignQuery.data;
  if (!isLoading && !isError && !c) throw notFound();

  const camDonations = donationsQuery.data ?? [];
  const camReports = reportsQuery.data ?? [];
  const pct = c ? Math.min(100, (c.raised / c.target) * 100) : 0;
  const expired = c ? isExpired(c) : false;

  return (
    <QueryState
      isLoading={isLoading}
      isError={isError}
      skeleton={<CampaignGridSkeleton />}
      errorMessage="Gagal memuat detail kampanye."
    >
      {c && (
        <div className="space-y-6 pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-navy transition-all"
          >
            <ArrowLeft className="h-4 w-4" /> Kembali ke daftar kampanye
          </Link>

          <div className="grid lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 space-y-4">
              <div className="glass rounded-2xl overflow-hidden">
                <div className="relative h-64 sm:h-80">
                  <img src={c.image} alt={c.title} className="h-full w-full object-cover" />
                  <Badge className="absolute top-4 left-4 bg-white/85 text-navy backdrop-blur rounded-full">
                    {c.category}
                  </Badge>
                </div>
                <div className="p-6">
                  <h1 className="text-2xl sm:text-3xl font-bold text-navy">{c.title}</h1>
                  <p className="mt-2 text-muted-foreground">{c.description}</p>
                  <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> Deadline{" "}
                      {new Date(c.deadline).toLocaleDateString("id-ID")}
                    </span>
                    <span className="flex items-center gap-1 font-mono">
                      <ShieldCheck className="h-3 w-3" /> Beneficiary {c.beneficiary}
                    </span>
                  </div>
                </div>
              </div>

              <Tabs defaultValue="reports" className="glass rounded-2xl p-2">
                <TabsList className="bg-secondary/60 rounded-xl">
                  <TabsTrigger value="reports" className="rounded-lg">
                    <FileImage className="h-4 w-4 mr-1" /> Laporan Transparansi
                  </TabsTrigger>
                  <TabsTrigger value="donations" className="rounded-lg">
                    <Users className="h-4 w-4 mr-1" /> Donatur
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="reports" className="p-4 space-y-3">
                  {camReports.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-6">
                      Belum ada laporan penyaluran untuk kampanye ini.
                    </p>
                  )}
                  {camReports.map((r) => (
                    <div
                      key={r.id}
                      className="rounded-xl bg-white/70 border border-border p-4 flex gap-4"
                    >
                      <img
                        src={r.receiptUrl}
                        alt={r.title}
                        className="h-20 w-20 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-semibold text-navy">{r.title}</h4>
                          <span className="text-sm font-bold text-electric whitespace-nowrap">
                            {r.amount} SOL
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {fmtDate(r.submittedAt)}
                        </p>
                        <p className="text-sm mt-1.5">{r.description}</p>
                        <Badge className="mt-2 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200 font-medium">
                          <ShieldCheck className="h-3 w-3 mr-1" /> Verified on Blockchain
                        </Badge>
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="donations" className="p-4">
                  {camDonations.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-6">
                      Jadilah donatur pertama untuk kampanye ini.
                    </p>
                  ) : (
                    <div className="divide-y divide-border">
                      {camDonations.map((d) => (
                        <div
                          key={d.id}
                          className="py-3 flex items-center justify-between gap-2 text-sm"
                        >
                          <span className="font-mono text-xs text-navy">{d.donor}</span>
                          <span className="font-semibold">{d.amount} SOL</span>
                          <a
                            href={`https://explorer.solana.com/tx/${d.txHash}?cluster=devnet`}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-xs text-electric hover:underline inline-flex items-center gap-1"
                          >
                            {shortAddr(d.txHash)} <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      ))}
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>

            <aside className="lg:col-span-2 space-y-4 lg:sticky lg:top-24 self-start">
              <div className="glass rounded-2xl p-6 space-y-4">
                <div>
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-muted-foreground">Terkumpul</span>
                    <span className="text-navy">
                      {c.raised} / {c.target} SOL
                    </span>
                  </div>
                  <div className="relative h-3 mt-2 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 gradient-primary rounded-full transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-1.5 text-xs text-muted-foreground text-right">
                    {pct.toFixed(1)}% tercapai
                  </div>
                </div>

                {expired ? (
                  <div className="rounded-xl bg-destructive/5 border border-destructive/20 p-4 text-sm text-destructive text-center">
                    Kampanye sudah berakhir.
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Sparkles className="h-3.5 w-3.5 text-electric" /> Dana ditahan smart contract
                      hingga laporan terverifikasi.
                    </div>
                    <DonateInline campaign={c} />
                  </>
                )}
              </div>
            </aside>
          </div>
        </div>
      )}
    </QueryState>
  );
}
