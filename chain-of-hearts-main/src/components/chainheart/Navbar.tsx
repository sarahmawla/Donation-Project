import {
  Wallet,
  Loader2,
  LogOut,
  Copy,
  Check,
  Heart,
  PlusCircle,
  ShieldCheck,
  Menu,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { useApp, shortAddr } from "@/lib/app-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navItems = [
  { to: "/", label: "Donasi", icon: Heart },
  { to: "/buat-campaign", label: "Buat Campaign", icon: PlusCircle },
  { to: "/akses-penerima", label: "Akses Penerima", icon: ShieldCheck },
] as const;

export function Navbar() {
  const { wallet, connecting, connect, disconnect } = useApp();
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);

  const handleConnect = async () => {
    toast.loading("Menghubungkan ke Solana Devnet...", { id: "wc" });
    try {
      await connect();
      toast.success("Wallet berhasil terhubung", {
        id: "wc",
        description: "Solana Devnet • Connected via Phantom",
      });
    } catch {
      toast.error("Gagal menghubungkan wallet", { id: "wc" });
    }
  };

  const copy = () => {
    if (!wallet) return;
    navigator.clipboard.writeText(wallet);
    setCopied(true);
    toast.success("Alamat disalin");
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="mx-auto max-w-7xl px-4 py-3">
        <nav className="glass rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link to="/" className="shrink-0">
              <Logo />
            </Link>
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((n) => {
                const Icon = n.icon;
                return (
                  <Link
                    key={n.to}
                    to={n.to}
                    activeOptions={{ exact: true }}
                    className="group flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-navy hover:bg-white/60 transition-all duration-300 data-[status=active]:text-navy data-[status=active]:bg-white/70"
                  >
                    <Icon className="h-4 w-4" />
                    {n.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {wallet ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="rounded-xl border-border bg-white/60 backdrop-blur hover:bg-white transition-all duration-300"
                  >
                    <span className="h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse" />
                    {shortAddr(wallet)}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="rounded-xl glass-strong">
                  <div className="px-2 py-1.5 text-xs text-muted-foreground">Solana Devnet</div>
                  <div className="px-2 pb-2 text-sm font-medium">Status: Connected via RPC</div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={copy} className="rounded-lg cursor-pointer">
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} Salin
                    alamat
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={disconnect}
                    className="rounded-lg cursor-pointer text-destructive"
                  >
                    <LogOut className="h-4 w-4" /> Disconnect
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                onClick={handleConnect}
                disabled={connecting}
                className="gradient-primary text-white rounded-xl shadow-glow hover:opacity-95 hover:scale-[1.02] transition-all duration-300"
              >
                {connecting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Wallet className="h-4 w-4" />
                )}
                <span className="hidden sm:inline">
                  {connecting ? "Connecting..." : "Connect Wallet"}
                </span>
              </Button>
            )}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden rounded-xl bg-white/60">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="glass-strong border-0 w-72">
                <div className="mt-8 flex flex-col gap-2">
                  {navItems.map((n) => {
                    const Icon = n.icon;
                    return (
                      <Link
                        key={n.to}
                        to={n.to}
                        onClick={() => setOpen(false)}
                        activeOptions={{ exact: true }}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-navy hover:bg-white/60 transition-all data-[status=active]:gradient-primary data-[status=active]:text-white"
                      >
                        <Icon className="h-4 w-4" />
                        {n.label}
                      </Link>
                    );
                  })}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
}
