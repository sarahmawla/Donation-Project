import { useQuery } from "@tanstack/react-query";
import { milestoneService } from "@/services/milestone-service";
import { queryKeys } from "./keys";

export function useMilestones() {
  return useQuery({
    queryKey: queryKeys.milestones,
    queryFn: () => milestoneService.getAll(),
  });
}
