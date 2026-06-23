import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar, Coins, Image as ImageIcon, Loader2, PlusCircle, Tag } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";
import { createCampaignSchema, type CreateCampaignFormValues } from "@/schemas/campaign";

const defaultImg =
  "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80&auto=format&fit=crop";

type CreateCampaignFormProps = {
  loading: boolean;
  onSubmit: (values: CreateCampaignFormValues) => void;
};

export function CreateCampaignForm({ loading, onSubmit }: CreateCampaignFormProps) {
  const form = useForm<CreateCampaignFormValues>({
    resolver: zodResolver(createCampaignSchema),
    defaultValues: {
      title: "",
      description: "",
      target: undefined,
      deadline: "",
      category: "Pendidikan",
      beneficiaryWallet: "",
      image: defaultImg,
    },
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="glass rounded-2xl p-6 sm:p-8 space-y-5"
      >
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Judul Kampanye</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  className="mt-1.5 rounded-xl h-11"
                  placeholder="cth: Beasiswa Anak Pesisir"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Deskripsi</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  className="mt-1.5 rounded-xl"
                  rows={4}
                  placeholder="Jelaskan tujuan dan dampak kampanye..."
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="target"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <Coins className="h-3 w-3 inline mr-1" /> Target (SOL)
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="number"
                    step="0.01"
                    className="mt-1.5 rounded-xl h-11"
                    placeholder="25"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="deadline"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <Calendar className="h-3 w-3 inline mr-1" /> Deadline
                </FormLabel>
                <FormControl>
                  <Input {...field} type="date" className="mt-1.5 rounded-xl h-11" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <Tag className="h-3 w-3 inline mr-1" /> Kategori
                </FormLabel>
                <FormControl>
                  <Input {...field} className="mt-1.5 rounded-xl h-11" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="image"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <ImageIcon className="h-3 w-3 inline mr-1" /> URL Gambar Sampul
                </FormLabel>
                <FormControl>
                  <Input {...field} className="mt-1.5 rounded-xl h-11" placeholder="https://..." />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="beneficiaryWallet"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Wallet Penerima Manfaat</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  className="mt-1.5 rounded-xl h-11 font-mono text-sm"
                  placeholder="0x..."
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          disabled={loading}
          className="w-full gradient-primary text-white rounded-xl h-12 shadow-glow hover:scale-[1.01] transition-all duration-300"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <PlusCircle className="h-4 w-4" />
          )}
          {loading ? "Deploying smart contract..." : "Deploy & Go Live"}
        </Button>
      </form>
    </Form>
  );
}
