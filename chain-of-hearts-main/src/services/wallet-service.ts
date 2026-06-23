type WalletListener = () => void;

export type WalletSnapshot = Readonly<{
  wallet: string | null;
  connecting: boolean;
}>;

const SERVER_SNAPSHOT: WalletSnapshot = {
  wallet: null,
  connecting: false,
};

export class WalletService {
  private address: string | null = null;

  private connecting = false;

  private listeners =
    new Set<WalletListener>();

  private snapshot: WalletSnapshot =
    SERVER_SNAPSHOT;

  getSnapshot() {
    return this.snapshot;
  }

  getServerSnapshot() {
    return SERVER_SNAPSHOT;
  }

  subscribe(listener: WalletListener) {
    this.listeners.add(listener);

    return () =>
      this.listeners.delete(listener);
  }

  private syncSnapshot() {
    const next = {
      wallet: this.address,
      connecting: this.connecting,
    };

    if (
      next.wallet ===
        this.snapshot.wallet &&
      next.connecting ===
        this.snapshot.connecting
    ) {
      return;
    }

    this.snapshot = next;
  }

  private notify() {
    this.syncSnapshot();

    this.listeners.forEach((l) =>
      l()
    );
  }

  async connect() {
    this.connecting = true;

    this.notify();

    try {
      const provider =
        (window as any)
          ?.phantom?.solana;

      if (!provider?.isPhantom) {
        throw new Error(
          "Phantom tidak ditemukan"
        );
      }

      const response =
        await provider.connect();

      this.address =
        response.publicKey.toString();

      return this.address;
    } finally {
      this.connecting = false;

      this.notify();
    }
  }

  async disconnect() {
    const provider =
      (window as any)
        ?.phantom?.solana;

    await provider?.disconnect?.();

    this.address = null;

    this.notify();
  }
}

export const walletService =
  new WalletService();

export const shortAddr = (
  address: string
) =>
  `${address.slice(0, 4)}...${address.slice(-4)}`;