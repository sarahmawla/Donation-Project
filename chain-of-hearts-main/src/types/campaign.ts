export type CampaignStatus = "active" | "expired" | "funded" | "cancelled";

export type Campaign = {
  id: string;
  title: string;
  description: string;
  image: string;
  target: number;
  raised: number;
  deadline: string;
  category: string;
  /** Display shorthand — mirrors beneficiaryWallet when truncated */
  beneficiary: string;
  beneficiaryWallet: string;
  contractAddress: string | null;
  creatorWallet: string | null;
  chainId: number;
  status: CampaignStatus;
};

export type CreateCampaignInput = {
  title: string;
  description: string;
  image: string;
  target: number;
  deadline: string;
  beneficiaryWallet: string;
  category: string;
  creatorWallet: string;
};
