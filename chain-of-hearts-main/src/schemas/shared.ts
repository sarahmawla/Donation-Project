import { z } from "zod";

export const walletAddressSchema = z
  .string()
  .min(1, "Alamat wallet wajib diisi")
  .regex(
    /^[1-9A-HJ-NP-Za-km-z]{32,44}$/,
    "Format alamat wallet Solana tidak valid"
  );

  export const positiveSolAmountSchema =
  z.coerce
    .number({
      invalid_type_error:
        "Nominal harus berupa angka",
    })
    .positive(
      "Nominal harus lebih dari 0"
    );

export const futureDateStringSchema = z
  .string()
  .min(1, "Tanggal wajib diisi")
  .refine((value) => {
    const date = new Date(value);
    return !Number.isNaN(date.getTime()) && date.getTime() > Date.now();
  }, "Deadline harus di masa depan");

export const requiredStringSchema = (label: string) =>
  z.string().trim().min(1, `${label} wajib diisi`);

export const optionalUrlSchema = z.string().url("URL tidak valid").optional().or(z.literal(""));
