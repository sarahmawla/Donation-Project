import { Connection } from "@solana/web3.js";

const RPC_URL = "https://api.devnet.solana.com";

export const solanaConnection = new Connection(
  RPC_URL,
  "confirmed"
);

export async function getCurrentSlot() {
  return await solanaConnection.getSlot();
}

export async function getBlockHeight() {
  return await solanaConnection.getBlockHeight();
}

export async function getNetworkStatus() {
  try {
    await solanaConnection.getVersion();

    return {
      connected: true,
      network: "Solana Devnet",
    };
  } catch {
    return {
      connected: false,
      network: "Unavailable",
    };
  }
}