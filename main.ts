// main.ts — entrypoint for the make.fun Solana memecoin paper-trading replay.
// The grader runs `node /bot/main.ts` (Node 22 strips the types; no build, no install).
// The strategy lives in strategy.ts; the SDK shim is vendored at vendor/makefun-bot.ts.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));