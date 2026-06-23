import { getInitialStoreState } from "./mock/seed-data";
import { appStore } from "./store/app-store";

let initialized = false;

export function initializeServices(): void {
  if (initialized) return;
  appStore.reset(getInitialStoreState());
  initialized = true;
}

export { campaignService, isExpired, refundEligible } from "./campaign-service";
export { donationService } from "./donation-service";
export { reportService } from "./report-service";
export { walletService, shortAddr } from "./wallet-service";
export { milestoneService } from "./milestone-service";
export { mockBlockchainService } from "./mock/mock-blockchain-service";
export type { IBlockchainService } from "./blockchain/interfaces";

initializeServices();
