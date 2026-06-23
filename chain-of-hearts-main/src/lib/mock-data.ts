/**
 * @deprecated Import types from `@/types` and helpers from `@/services` instead.
 * Kept for backward compatibility during migration.
 */
export type { Campaign, Donation, Report, Milestone } from "@/types";
export { isExpired, refundEligible } from "@/services/campaign-service";
