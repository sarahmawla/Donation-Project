export type DonationStatus = "pending" | "confirmed" | "failed";

export type Donation = {
  id: string;
  campaignId: string;
  donor: string;
  amount: number;
  txHash: string;
  blockNumber: number | null;
  status: DonationStatus;
  timestamp: string;
};

export type CreateDonationInput = {
  campaignId: string;
  donor: string;
  amount: number;
};
