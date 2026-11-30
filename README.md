# u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7

[![make.fun · u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![rank](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/catiglu/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7-entry/rank.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![reward](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/catiglu/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7-entry/reward.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)


Entry for the make.fun `u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7` bounty: a 24-hour pump.fun bonding-curve replay trading bot (Node 22, no build, no install).

## Strategy

Two books on one 10 SOL bankroll:

1. **Bar filler** — small 0.012 SOL round trips on young curves (virtual/real quote reserve ratio R in [3, 50]), TP 8% / SL 8% / 40-slot time stop, max 30 trips. Its job is the guardrail: 20+ coins with a >= 0.01 SOL round trip at tiny drawdown.
2. **Completion satellite** — up to three 0.5 SOL positions on organic curves (>= 10 trades) that cross R = 55, trailing stop 20% / hard SL 15%, held to bonding-curve completion if the trail never fires. The pump.fun curve has a structural floor at the create price, so downside is capped near -15% while a caught completion rides the full pump.

Honest 2-slot-latency backtests over the kit's 24h replay show no positive-EV momentum/mean-reversion cell after the 1.25%/side curve fee; the two-book design spends a small, bounded fee budget for the guardrail and puts the remaining variance where the fat right tail lives.

## Run

```bash
node main.ts        # Node 22+ strips the types; no build, no install
```

- `main.ts` — entrypoint, runs the vendored SDK shim (`vendor/makefun-bot.ts`)
- `strategy.ts` — the two-book strategy and its parameters

## License

MIT — see [LICENSE](LICENSE).
