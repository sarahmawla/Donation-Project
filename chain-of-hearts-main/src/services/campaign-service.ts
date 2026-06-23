import { mockTxHash } from "@/lib/hash";
import type { Campaign, CreateCampaignInput } from "@/types/campaign";
import { appStore } from "./store/app-store";

const SEPOLIA_CHAIN_ID = 11155111;

export class CampaignService {
  async getAll(): Promise<Campaign[]> {
    return [...appStore.getSnapshot().campaigns];
  }

  async getById(id: string): Promise<Campaign | undefined> {
    return appStore.getSnapshot().campaigns.find((c) => c.id === id);
  }

  isExpired(campaign: Campaign): boolean {
    return new Date(campaign.deadline).getTime() < Date.now();
  }

  refundEligible(campaign: Campaign): boolean {
    return this.isExpired(campaign) && campaign.raised < campaign.target;
  }

  private deriveStatus(campaign: Campaign): Campaign["status"] {
    if (campaign.raised >= campaign.target) return "funded";
    if (this.isExpired(campaign)) return "expired";
    return "active";
  }

  create(input: CreateCampaignInput): Campaign {
    const id = `c${Date.now()}`;
    const campaign: Campaign = {
      id,
      title: input.title,
      description: input.description,
      image: input.image,
      target: input.target,
      raised: 0,
      deadline: input.deadline,
      category: input.category,
      beneficiary: input.beneficiaryWallet,
      beneficiaryWallet: input.beneficiaryWallet,
      contractAddress: mockTxHash(`contract-${id}`),
      creatorWallet: input.creatorWallet,
      chainId: SEPOLIA_CHAIN_ID,
      status: "active",
    };

    appStore.setState((prev) => ({
      ...prev,
      campaigns: [campaign, ...prev.campaigns],
    }));

    return campaign;
  }

  incrementRaised(campaignId: string, amount: number): void {
    appStore.setState((prev) => ({
      ...prev,
      campaigns: prev.campaigns.map((c) => {
        if (c.id !== campaignId) return c;
        const raised = +(c.raised + amount).toFixed(4);
        const updated = { ...c, raised };
        return { ...updated, status: this.deriveStatus(updated) };
      }),
    }));
  }
}

export const campaignService = new CampaignService();

export const isExpired = (campaign: Campaign) => campaignService.isExpired(campaign);
export const refundEligible = (campaign: Campaign) => campaignService.refundEligible(campaign);
