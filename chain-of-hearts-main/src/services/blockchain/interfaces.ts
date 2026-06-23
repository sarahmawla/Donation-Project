import type {
  ClaimRefundParams,
  ClaimRefundResult,
  CreateCampaignParams,
  CreateCampaignResult,
  DonateParams,
  DonateResult,
  UploadReportParams,
  UploadReportResult,
} from "./types";

export interface IBlockchainService {
  createCampaign(params: CreateCampaignParams): Promise<CreateCampaignResult>;
  donate(params: DonateParams): Promise<DonateResult>;
  claimRefund(params: ClaimRefundParams): Promise<ClaimRefundResult>;
  uploadReport(params: UploadReportParams): Promise<UploadReportResult>;
}
