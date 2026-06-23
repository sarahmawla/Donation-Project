import { mockTxHash } from "@/lib/hash";
import type { IBlockchainService } from "@/services/blockchain/interfaces";
import type {
  ClaimRefundParams,
  ClaimRefundResult,
  CreateCampaignParams,
  CreateCampaignResult,
  DonateParams,
  DonateResult,
  UploadReportParams,
  UploadReportResult,
} from "@/services/blockchain/types";
import { campaignService } from "@/services/campaign-service";
import { donationService } from "@/services/donation-service";
import { reportService } from "@/services/report-service";

const DEPLOY_DELAY_MS = 1500;
const DONATE_DELAY_MS = 1400;
const REFUND_DELAY_MS = 1200;
const IPFS_DELAY_MS = 1200;
const CONTRACT_DELAY_MS = 1000;

export class MockBlockchainService implements IBlockchainService {
  async createCampaign(params: CreateCampaignParams): Promise<CreateCampaignResult> {
    await new Promise((resolve) => setTimeout(resolve, DEPLOY_DELAY_MS));
    const campaign = campaignService.create(params);
    return {
      campaign,
      txHash: mockTxHash(`deploy-${campaign.id}`),
    };
  }

  async donate(params: DonateParams): Promise<DonateResult> {
    await new Promise((resolve) => setTimeout(resolve, DONATE_DELAY_MS));
    const donation = donationService.create(params);
    return {
      donation,
      txHash: donation.txHash,
    };
  }

  async claimRefund(params: ClaimRefundParams): Promise<ClaimRefundResult> {
    await new Promise((resolve) => setTimeout(resolve, REFUND_DELAY_MS));
    return {
      txHash: mockTxHash(`refund-${params.campaignId}-${params.donor}`),
    };
  }

  async uploadReport(params: UploadReportParams): Promise<UploadReportResult> {
    await new Promise((resolve) => setTimeout(resolve, IPFS_DELAY_MS));
    const ipfsCid = `Qm${mockTxHash(`ipfs-upload-${Date.now()}`).slice(2, 12)}`;
    await new Promise((resolve) => setTimeout(resolve, CONTRACT_DELAY_MS));
    const report = reportService.create({ ...params, ipfsCid });
    return {
      report,
      ipfsCid,
      txHash: mockTxHash(`report-${report.id}`),
    };
  }
}

export const mockBlockchainService = new MockBlockchainService();
