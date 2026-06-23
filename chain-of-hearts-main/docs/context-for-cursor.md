Project: Chain of Hearts

Current State:
- Frontend running
- Build passes
- Dev server passes
- Architecture refactored
- TanStack Query integrated
- MockBlockchainService exists
- WalletService exists
- React 19 useSyncExternalStore fixed

Do NOT:
- rewrite UI
- change routes
- remove service abstraction

Next Goal:
- lightweight Solana integration
- use only @solana/web3.js
- no Anchor
- no Solana CLI
- no wallet adapter yet