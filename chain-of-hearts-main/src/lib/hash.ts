/** Deterministic mock transaction hash for demo / testnet simulation. */
export function mockTxHash(seed: string): string {
  const hex = Array.from(seed)
    .reduce((acc, char) => acc + char.charCodeAt(0).toString(16), "")
    .padEnd(64, "a")
    .slice(0, 64);
  return `0x${hex}`;
}
