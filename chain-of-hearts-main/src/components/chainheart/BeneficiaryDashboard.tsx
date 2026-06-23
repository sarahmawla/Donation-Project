import { useState } from "react";
import { CheckCircle2, Circle, Wallet, ArrowUpRight, Coins, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { UploadReportForm } from "@/components/chainheart/forms/UploadReportForm";
import { QueryState } from "@/components/chainheart/QueryState";
import { cn } from "@/lib/utils";
import { useCampaigns, useMilestones, useReports, useUploadReport } from "@/hooks/queries";
import type { Report } from "@/types/report";
import type { ReportUploadFormValues } from "@/schemas/report";

const statusStyle: Record<Report["status"], string> = {
  Draft: "bg-slate-100 text-slate-600 border border-slate-200",
  "Pending Verification": "bg-amber-100 text-amber-700 border border-amber-200",
  "Verified on Blockchain": "bg-emerald-100 text-emerald-700 border border-emerald-200",
};

export function BeneficiaryDashboard() {
  const reportsQuery = useReports();
  const campaignsQuery = useCampaigns();
  const milestonesQuery = useMilestones();
  const uploadReport = useUploadReport();
  const [uploadFormKey, setUploadFormKey] = useState(0);

  const reports = reportsQuery.data ?? [];
  const campaigns = campaignsQuery.data ?? [];
  const milestones = milestonesQuery.data ?? [];

  const allocated = 50;
  const released = reports
    .filter((r) => r.status === "Verified on Blockchain")
    .reduce((a, b) => a + b.amount, 0);
  const remaining = Math.max(0, allocated - released);

  const handleUpload = async (values: ReportUploadFormValues & { receiptUrl: string }) => {
    toast.loading("Mengunggah bukti ke IPFS...", { id: "ipfs" });
    try {
      await uploadReport.mutateAsync({
        campaignId: values.campaignId,
        title: values.title,
        description: values.description,
        amount: values.amount,
        receiptUrl: values.receiptUrl,
      });
      toast.success("Verified on Blockchain ✓", {
        id: "ipfs",
        description: "Laporan kini tampil publik di halaman kampanye.",
      });
      setUploadFormKey((k) => k + 1);
    } catch {
      toast.error("Gagal mengunggah laporan", { id: "ipfs" });
    }
  };

  return (
    <div className="space-y-10">
      <header>
        <Badge className="rounded-full bg-violet-100 text-violet-700 hover:bg-violet-100">
          <ShieldCheck className="h-3 w-3 mr-1" /> Beneficiary Wallet • 0x9aB3...c12F
        </Badge>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-navy">
          Dashboard Penerima Manfaat
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Setiap laporan yang Anda kirim langsung diverifikasi di blockchain dan tampil publik bagi
          donatur.
        </p>
      </header>

      <section className="grid sm:grid-cols-3 gap-4">
        <StatCard
          label="Dana Dialokasikan"
          value={`${allocated.toFixed(2)} SOL`}
          icon={Coins}
          tone="primary"
        />
        <StatCard
          label="Dana Dicairkan"
          value={`${released.toFixed(2)} SOL`}
          icon={ArrowUpRight}
          tone="success"
        />
        <StatCard
          label="Sisa di Smart Contract"
          value={`${remaining.toFixed(2)} SOL`}
          icon={Wallet}
          tone="muted"
        />
      </section>

      <section className="grid lg:grid-cols-5 gap-6">
        <QueryState
          isLoading={milestonesQuery.isLoading}
          isError={milestonesQuery.isError}
          errorMessage="Gagal memuat milestone."
        >
          <div className="lg:col-span-2 glass rounded-2xl p-6">
            <h3 className="font-bold text-navy">Milestone Tracking</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Tahapan proyek &quot;Bantuan Pendidikan Anak Pelosok&quot;.
            </p>
            <ol className="mt-6 relative">
              <span className="absolute left-3 top-2 bottom-2 w-px bg-border" />
              {milestones.map((m, i) => (
                <li key={m.id} className="relative pl-10 pb-6 last:pb-0">
                  <span
                    className={cn(
                      "absolute left-0 top-1 h-6 w-6 rounded-full flex items-center justify-center",
                      m.status === "completed" && "gradient-primary text-white shadow-glow",
                      m.status === "in-progress" &&
                        "bg-amber-100 text-amber-700 ring-4 ring-amber-100/60",
                      m.status === "upcoming" && "bg-secondary text-muted-foreground",
                    )}
                  >
                    {m.status === "completed" ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Circle className="h-3 w-3" />
                    )}
                  </span>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold text-navy text-sm">{m.title}</h4>
                    <span className="text-xs font-medium text-electric whitespace-nowrap">
                      {m.amount} SOL
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{m.description}</p>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    {new Date(m.date).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                  {i === 1 && (
                    <Badge className="mt-2 bg-amber-100 text-amber-700 rounded-full text-[10px]">
                      Berlangsung
                    </Badge>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </QueryState>

        <div className="lg:col-span-3 space-y-6">
          <QueryState
            isLoading={campaignsQuery.isLoading}
            isError={campaignsQuery.isError}
            errorMessage="Gagal memuat kampanye."
          >
            <UploadReportForm
              key={uploadFormKey}
              campaigns={campaigns.map((c) => ({ id: c.id, title: c.title }))}
              loading={uploadReport.isPending}
              onSubmit={handleUpload}
            />
          </QueryState>

          <QueryState
            isLoading={reportsQuery.isLoading}
            isError={reportsQuery.isError}
            isEmpty={reports.length === 0}
            emptyMessage="Belum ada laporan."
            errorMessage="Gagal memuat riwayat laporan."
          >
            <div className="glass rounded-2xl p-6">
              <h3 className="font-bold text-navy">Riwayat Laporan</h3>
              <div className="mt-4 divide-y divide-border">
                {reports.map((r) => (
                  <div key={r.id} className="py-3 flex items-center gap-3">
                    <img src={r.receiptUrl} alt="" className="h-12 w-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <p className="font-medium text-sm text-navy truncate">{r.title}</p>
                        <span className="text-sm font-semibold whitespace-nowrap">
                          {r.amount} SOL
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{r.description}</p>
                    </div>
                    <Badge
                      className={cn(
                        "rounded-full font-medium whitespace-nowrap",
                        statusStyle[r.status],
                      )}
                    >
                      {r.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </QueryState>
        </div>
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  icon: typeof Coins;
  tone: "primary" | "success" | "muted";
}) {
  return (
    <div className="glass rounded-2xl p-5 flex items-center gap-4 hover:shadow-glow transition-all duration-300">
      <div
        className={cn(
          "h-12 w-12 rounded-xl flex items-center justify-center",
          tone === "primary" && "gradient-primary text-white",
          tone === "success" && "bg-emerald-100 text-emerald-700",
          tone === "muted" && "bg-secondary text-navy",
        )}
      >
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-xl font-bold text-navy">{value}</div>
      </div>
    </div>
  );
}
