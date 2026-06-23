import { mockTxHash } from "@/lib/hash";
import type { CreateReportInput, Report } from "@/types/report";
import { appStore } from "./store/app-store";

export class ReportService {
  async getAll(): Promise<Report[]> {
    return [...appStore.getSnapshot().reports];
  }

  async getByCampaign(campaignId: string): Promise<Report[]> {
    return appStore.getSnapshot().reports.filter((r) => r.campaignId === campaignId);
  }

  create(input: CreateReportInput): Report {
    const id = `r${Date.now()}`;
    const verificationStatus: Report["verificationStatus"] = "Verified on Blockchain";
    const ipfsCid = input.ipfsCid ?? `Qm${mockTxHash(`ipfs-${id}`).slice(2, 12)}`;

    const report: Report = {
      id,
      campaignId: input.campaignId,
      title: input.title,
      description: input.description,
      amount: input.amount,
      receiptUrl: input.receiptUrl,
      ipfsCid,
      verificationStatus,
      status: verificationStatus,
      submittedAt: new Date().toISOString(),
    };

    appStore.setState((prev) => ({
      ...prev,
      reports: [report, ...prev.reports],
    }));

    return report;
  }
}

export const reportService = new ReportService();
