import { Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

type QueryStateProps = {
  isLoading: boolean;
  isError: boolean;
  isEmpty?: boolean;
  emptyMessage?: string;
  errorMessage?: string;
  children: React.ReactNode;
  skeleton?: React.ReactNode;
};

export function QueryState({
  isLoading,
  isError,
  isEmpty = false,
  emptyMessage = "Tidak ada data.",
  errorMessage = "Gagal memuat data. Silakan coba lagi.",
  children,
  skeleton,
}: QueryStateProps) {
  if (isLoading) {
    return (
      skeleton ?? (
        <div className="flex items-center justify-center py-12 text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin mr-2" />
          Memuat...
        </div>
      )
    );
  }

  if (isError) {
    return (
      <div className="glass rounded-2xl p-8 text-center text-sm text-destructive">
        {errorMessage}
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="glass rounded-2xl p-8 text-center text-sm text-muted-foreground">
        {emptyMessage}
      </div>
    );
  }

  return <>{children}</>;
}

export function CampaignGridSkeleton() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="glass rounded-2xl overflow-hidden">
          <Skeleton className="h-44 w-full rounded-none" />
          <div className="p-5 space-y-3">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-2.5 w-full rounded-full" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}
