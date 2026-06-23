import { useEffect, useState } from "react";

import {
  getBlockHeight,
  getCurrentSlot,
  getNetworkStatus,
} from "@/services/blockchain/solana-service";

type Status = {
  network: string;
  connected: boolean;
};

export function SolanaStatus() {
  const [slot, setSlot] = useState<number | null>(null);
  const [blockHeight, setBlockHeight] = useState<number | null>(null);
  const [status, setStatus] = useState<Status | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [network, currentSlot, height] =
          await Promise.all([
            getNetworkStatus(),
            getCurrentSlot(),
            getBlockHeight(),
          ]);

        setStatus(network);
        setSlot(currentSlot);
        setBlockHeight(height);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) {
    return <div>Connecting to Solana...</div>;
  }

  return (
    <div className="rounded-lg border p-4">
      <h3 className="font-semibold mb-2">
        Blockchain Status
      </h3>

      <p>
        Network: {status?.network}
      </p>

      <p>
        Connection:{" "}
        {status?.connected
          ? "Connected"
          : "Disconnected"}
      </p>

      <p>
        Current Slot: {slot}
      </p>

      <p>
        Block Height: {blockHeight}
      </p>
    </div>
  );
}