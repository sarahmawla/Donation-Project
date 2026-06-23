import { zodResolver } from "@hookform/resolvers/zod";
import { FileImage, Loader2, Upload } from "lucide-react";
import { useRef, useState } from "react";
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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { reportUploadSchema, type ReportUploadFormValues } from "@/schemas/report";
import { cn } from "@/lib/utils";

type CampaignOption = { id: string; title: string };

type UploadReportFormProps = {
  campaigns: CampaignOption[];
  loading: boolean;
  onSubmit: (values: ReportUploadFormValues & { receiptUrl: string }) => void;
};

export function UploadReportForm({ campaigns, loading, onSubmit }: UploadReportFormProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const form = useForm<ReportUploadFormValues>({
    resolver: zodResolver(reportUploadSchema),
    defaultValues: {
      campaignId: campaigns[0]?.id ?? "",
      title: "",
      description: "",
      amount: undefined,
    },
  });

  const handleFile = (file: File) => {
    form.setValue("receiptFile", file, { shouldValidate: true });
    setPreview(URL.createObjectURL(file));
    const currentTitle = form.getValues("title");
    if (!currentTitle) {
      form.setValue("title", file.name.replace(/\.[^.]+$/, ""));
    }
  };

  const handleFormSubmit = (values: ReportUploadFormValues) => {
    const receiptUrl = preview ?? URL.createObjectURL(values.receiptFile);
    onSubmit({ ...values, receiptUrl });
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleFormSubmit)}
        className="glass rounded-2xl p-6 space-y-4"
      >
        <div>
          <h3 className="font-bold text-navy flex items-center gap-2">
            <Upload className="h-5 w-5" /> Upload Laporan Penyaluran
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            Bukti tersimpan permanen di IPFS dan langsung terverifikasi di smart contract.
          </p>
        </div>

        <FormField
          control={form.control}
          name="campaignId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Kampanye Terkait</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger className="mt-1.5 rounded-xl">
                    <SelectValue placeholder="Pilih kampanye" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {campaigns.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="receiptFile"
          render={() => (
            <FormItem>
              <Label>Bukti Kuitansi</Label>
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDrag(true);
                }}
                onDragLeave={() => setDrag(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDrag(false);
                  const f = e.dataTransfer.files?.[0];
                  if (f) handleFile(f);
                }}
                onClick={() => inputRef.current?.click()}
                className={cn(
                  "rounded-xl border-2 border-dashed p-6 text-center cursor-pointer transition-all duration-300",
                  drag
                    ? "border-electric bg-electric/5"
                    : "border-border hover:border-electric/60 hover:bg-secondary/40",
                )}
              >
                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFile(f);
                  }}
                />
                {preview ? (
                  <div className="flex items-center justify-center gap-3">
                    <img src={preview} alt="" className="h-20 w-20 rounded-lg object-cover" />
                    <div className="text-left">
                      <p className="text-sm font-medium text-navy truncate max-w-[180px]">
                        {form.getValues("receiptFile")?.name}
                      </p>
                      <p className="text-xs text-muted-foreground">Klik untuk mengganti</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <FileImage className="h-10 w-10 mx-auto text-muted-foreground" />
                    <p className="mt-2 text-sm font-medium text-navy">Drag & drop foto kuitansi</p>
                    <p className="text-xs text-muted-foreground">atau klik untuk memilih file</p>
                  </>
                )}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Judul Laporan</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  className="mt-1.5 rounded-xl"
                  placeholder="cth: Pembelian 100 paket sembako"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid sm:grid-cols-2 gap-3">
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Deskripsi Pengeluaran</FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    rows={2}
                    className="mt-1.5 rounded-xl"
                    placeholder="Detail penggunaan dana..."
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nominal Digunakan (SOL)</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="number"
                    step="0.001"
                    className="mt-1.5 rounded-xl"
                    placeholder="0.5"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full gradient-primary text-white rounded-xl h-11 shadow-glow hover:scale-[1.01] transition-all duration-300"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
          {loading ? "Memverifikasi on-chain..." : "Submit & Verify On-Chain"}
        </Button>
      </form>
    </Form>
  );
}
