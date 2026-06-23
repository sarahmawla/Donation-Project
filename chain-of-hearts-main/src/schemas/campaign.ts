import { z } from "zod";
import {
  futureDateStringSchema,
  positiveSolAmountSchema,
  requiredStringSchema,
  walletAddressSchema,
} from "./shared";

export const createCampaignSchema = z.object({
  title: requiredStringSchema("Judul kampanye"),
  description: requiredStringSchema("Deskripsi"),
  target: positiveSolAmountSchema,
  deadline: futureDateStringSchema,
  category: requiredStringSchema("Kategori"),
  beneficiaryWallet: walletAddressSchema,
  image: z.union([z.string().url("URL gambar tidak valid"), z.literal("")]).optional(),
});

export type CreateCampaignFormValues = z.infer<typeof createCampaignSchema>;
