import { z } from "zod";
import { positiveSolAmountSchema, requiredStringSchema } from "./shared";

export const reportUploadSchema = z.object({
  campaignId: requiredStringSchema("Kampanye"),
  title: requiredStringSchema("Judul laporan"),
  description: requiredStringSchema("Deskripsi"),
  amount: positiveSolAmountSchema,
  receiptFile: z
    .custom<File>((value) => value instanceof File, "Bukti kuitansi wajib diunggah")
    .refine((file) => file.type.startsWith("image/"), "File harus berupa gambar"),
});

export type ReportUploadFormValues = z.infer<typeof reportUploadSchema>;
