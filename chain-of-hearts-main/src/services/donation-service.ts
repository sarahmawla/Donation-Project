import { mockTxHash } from "@/lib/hash";
import type { CreateDonationInput, Donation } from "@/types/donation";
import { campaignService } from "./campaign-service";
import { appStore } from "./store/app-store";

export class DonationService {
  async getAll(): Promise<Donation[]> {
    return [...appStore.getSnapshot().donations];
  }

  async getByCampaign(campaignId: string): Promise<Donation[]> {
    return appStore.getSnapshot().donations.filter((d) => d.campaignId === campaignId);
  }

  create(input: CreateDonationInput): Donation {
    const donation: Donation = {
      id: `d${Date.now()}`,
      campaignId: input.campaignId,
      donor: input.donor,
      amount: input.amount,
      timestamp: new Date().toISOString(),
      txHash: mockTxHash(`donation${Date.now()}`),
      blockNumber: 5_821_500 + Math.floor(Math.random() * 100),
      status: "confirmed",
    };

    appStore.setState((prev) => ({
      ...prev,
      donations: [donation, ...prev.donations],
    }));

    campaignService.incrementRaised(input.campaignId, input.amount);
    return donation;
  }
}

export const donationService = new DonationService();
