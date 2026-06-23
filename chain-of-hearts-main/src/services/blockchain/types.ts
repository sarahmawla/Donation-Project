import type { Campaign, CreateCampaignInput } from "@/types/campaign";
import type { Donation } from "@/types/donation";
import type { CreateReportInput, Report } from "@/types/report";

export type CreateCampaignParams = CreateCampaignInput;

export type CreateCampaignResult = {
  campaign: Campaign;
  txHash: string;
};

export type DonateParams = {
  campaignId: string;
  donor: string;
  amount: number;
};

export type DonateResult = {
  donation: Donation;
  txHash: string;
};

export type ClaimRefundParams = {
  campaignId: string;
  donor: string;
};

export type ClaimRefundResult = {
  txHash: string;
};

export type UploadReportParams = CreateReportInput;

export type UploadReportResult = {
  report: Report;
  ipfsCid: string;
  txHash: string;
};
