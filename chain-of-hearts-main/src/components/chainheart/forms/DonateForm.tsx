import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { donationSchema, type DonationFormValues } from "@/schemas/donation";

type DonateFormProps = {
  loading: boolean;
  onSubmit: (values: DonationFormValues) => void;
};

export function DonateForm({ loading, onSubmit }: DonateFormProps) {
  const form = useForm<DonationFormValues>({
    resolver: zodResolver(donationSchema),
    defaultValues: { amount: 0.05 },
  });

  const amount = form.watch("amount") || 0;
  const fee = (amount * 0.02).toFixed(4);
  const net = (amount * 0.98).toFixed(4);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nominal Donasi (SOL)</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="number"
                  step="0.001"
                  min="0"
                  className="flex h-11 w-full rounded-xl border border-input bg-white/70 px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <p className="text-xs text-muted-foreground">
          Termasuk biaya platform 2%. Net ke kampanye:{" "}
          <span className="font-semibold text-foreground">{net} SOL</span> • Fee: {fee} SOL.
        </p>
        <Button
          type="submit"
          disabled={loading}
          className="w-full gradient-primary text-white rounded-xl h-11 shadow-glow hover:scale-[1.01] transition-all duration-300"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          {loading ? "Mengonfirmasi..." : "Kirim Transaksi"}
        </Button>
      </form>
    </Form>
  );
}
