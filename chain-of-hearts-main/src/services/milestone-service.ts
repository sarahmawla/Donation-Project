import type { Milestone } from "@/types/milestone";
import { seedMilestones } from "./mock/seed-data";

export class MilestoneService {
  async getAll(): Promise<Milestone[]> {
    return [...seedMilestones];
  }
}

export const milestoneService = new MilestoneService();
