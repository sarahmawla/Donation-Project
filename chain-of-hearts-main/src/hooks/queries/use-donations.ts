import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { donationService } from "@/services/donation-service";
import { mockBlockchainService } from "@/services/mock/mock-blockchain-service";
import { queryKeys } from "./keys";

export function useDonations() {
  return useQuery({
    queryKey: queryKeys.donations,
    queryFn: () => donationService.getAll(),
  });
}

export function useDonationsByCampaign(campaignId: string) {
  return useQuery({
    queryKey: queryKeys.donationsByCampaign(campaignId),
    queryFn: () => donationService.getByCampaign(campaignId),
    enabled: Boolean(campaignId),
  });
}

export function useDonate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: { campaignId: string; donor: string; amount: number }) =>
      mockBlockchainService.donate(params),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.donations });
      void queryClient.invalidateQueries({ queryKey: queryKeys.campaigns });
      void queryClient.invalidateQueries({ queryKey: queryKeys.campaign(variables.campaignId) });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.donationsByCampaign(variables.campaignId),
      });
    },
  });
}

export function useClaimRefund() {
  return useMutation({
    mutationFn: (params: { campaignId: string; donor: string }) =>
      mockBlockchainService.claimRefund(params),
  });
}
