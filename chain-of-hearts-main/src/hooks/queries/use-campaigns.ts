import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CreateCampaignFormValues } from "@/schemas/campaign";
import { campaignService } from "@/services/campaign-service";
import { mockBlockchainService } from "@/services/mock/mock-blockchain-service";
import { queryKeys } from "./keys";

export function useCampaigns() {
  return useQuery({
    queryKey: queryKeys.campaigns,
    queryFn: () => campaignService.getAll(),
  });
}

export function useCampaign(id: string) {
  return useQuery({
    queryKey: queryKeys.campaign(id),
    queryFn: () => campaignService.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreateCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      values: CreateCampaignFormValues & { creatorWallet: string; image: string },
    ) => {
      return mockBlockchainService.createCampaign({
        title: values.title,
        description: values.description,
        target: values.target,
        deadline: new Date(values.deadline).toISOString(),
        category: values.category,
        beneficiaryWallet: values.beneficiaryWallet,
        creatorWallet: values.creatorWallet,
        image: values.image,
      });
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.campaigns });
    },
  });
}
