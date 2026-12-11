// The record of the public "Try to steal it" challenge on mainnet (DECISIONS.md D133, D154, D158). From 13 October
// 2026 the main key of this stake account was published on /challenge; no one took the stake. On 28 October the owner
// moved it to a new wallet with Rescue, and on 4 November withdrew it. Every value below is public on the network:
// addresses, amounts, transaction signatures and block times. No key is here.
import type { Address } from '@solana/kit';

export const CHALLENGE_RESULT = {
  /** Staker and withdrawer of the stake account until the rescue. Its private key was public: never fund it. */
  mainKey: 'k58pveSMKrZzpmuhSxjVssPWpZLUoKgESwdWP4mJkrw' as Address,
  stakeAccount: '3zFC5aZTNg1VfH7WoAtmeS94NVyLxYQmEw6jxWM6o3Dw' as Address,
  /** Block time of the lock, unix seconds: 13 October 2026. */
  startedAt: 1_791_914_226n,
  /** Lamports the stake account held once it was set up. */
  startLamports: 1_010_278_760n,
  /** End of the lock as it was set: 2027-04-14 00:00:00 UTC. */
  lockUntil: 1_807_660_800n,
  /** Rescue (F4): both authorities to a new wallet, signed by the main key, the second key and the new wallet. */
  rescuedAt: 1_793_182_648n,
  rescueTx: '48YGRA8w97KRKg4To5AQzqMZJNPkpYAKMKJBpirVtBTQNAyDGdjGTriku7j8HqPoaVKgoewSV7xMQXhEjqdtoANf',
  /** The second key removes the lock, then the new wallet withdraws everything: 4 November 2026. */
  withdrawnAt: 1_793_779_259n,
  withdrawTx: '52AjRs79bAoNANhtPA33v6XiGitvu5J7SQwvNTy2qrYMAWEwEdGbmTmBh4hvKHeZF97ejNz7zsvuRg3hx6tKeLbR',
  /** What the withdrawal moved: the start plus staking rewards. */
  withdrawnLamports: 1_012_233_898n,
} as const;
