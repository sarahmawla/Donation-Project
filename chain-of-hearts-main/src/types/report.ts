export type VerificationStatus = "Draft" | "Pending Verification" | "Verified on Blockchain";

export type Report = {
  id: string;
  campaignId: string;
  title: string;
  description: string;
  amount: number;
  receiptUrl: string;
  ipfsCid: string | null;
  verificationStatus: VerificationStatus;
  /** Kept for UI compatibility — always mirrors verificationStatus */
  status: VerificationStatus;
  submittedAt: string;
};

export type CreateReportInput = {
  campaignId: string;
  title: string;
  description: string;
  amount: number;
  receiptUrl: string;
  ipfsCid?: string | null;
};
