export const queryKeys = {
  campaigns: ["campaigns"] as const,
  campaign: (id: string) => ["campaigns", id] as const,
  donations: ["donations"] as const,
  donationsByCampaign: (campaignId: string) => ["donations", "campaign", campaignId] as const,
  reports: ["reports"] as const,
  reportsByCampaign: (campaignId: string) => ["reports", "campaign", campaignId] as const,
  milestones: ["milestones"] as const,
};
