export type MilestoneStatus = "completed" | "in-progress" | "upcoming";

export type Milestone = {
  id: string;
  title: string;
  description: string;
  amount: number;
  status: MilestoneStatus;
  date: string;
};
