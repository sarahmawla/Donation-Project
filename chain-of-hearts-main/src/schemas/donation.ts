import { z } from "zod";
import { positiveSolAmountSchema } from "./shared";

export const donationSchema = z.object({
  amount: positiveSolAmountSchema,
});

export type DonationFormValues = z.infer<typeof donationSchema>;
