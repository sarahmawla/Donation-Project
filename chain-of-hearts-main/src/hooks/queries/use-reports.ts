import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CreateReportInput } from "@/types/report";
import { mockBlockchainService } from "@/services/mock/mock-blockchain-service";
import { reportService } from "@/services/report-service";
import { queryKeys } from "./keys";

export function useReports() {
  return useQuery({
    queryKey: queryKeys.reports,
    queryFn: () => reportService.getAll(),
  });
}

export function useReportsByCampaign(campaignId: string) {
  return useQuery({
    queryKey: queryKeys.reportsByCampaign(campaignId),
    queryFn: () => reportService.getByCampaign(campaignId),
    enabled: Boolean(campaignId),
  });
}

export function useUploadReport() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateReportInput) => mockBlockchainService.uploadReport(input),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.reports });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.reportsByCampaign(variables.campaignId),
      });
    },
  });
}
