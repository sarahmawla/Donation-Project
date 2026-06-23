import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { shortAddr, walletService } from "@/services/wallet-service";

type AppState = {
  wallet: string | null;
  connecting: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
};

const AppContext = createContext<AppState | null>(null);

const subscribe = (onStoreChange: () => void) => walletService.subscribe(onStoreChange);
const getSnapshot = () => walletService.getSnapshot();
const getServerSnapshot = () => walletService.getServerSnapshot();

export function AppProvider({ children }: { children: ReactNode }) {
  const { wallet, connecting } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const value = useMemo<AppState>(
    () => ({
      wallet,
      connecting,
      connect: async () => {
        await walletService.connect();
      },
      disconnect: () => walletService.disconnect(),
    }),
    [wallet, connecting],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

export { shortAddr };
