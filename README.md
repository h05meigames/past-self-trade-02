# One Line to Your Past Self Before That Trade

[![make.fun · u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/h05meigames/past-self-trade-02/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/h05meigames/past-self-trade-02/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

The one line you would send back to yourself moments before that one trade
you would undo, written for the make.fun bounty
[One Line to Your Past Self Before That Trade](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966).

## The entry

> Hey, past me — don't swap your whole ETH stack for that 40%-APY 'stablecoin': the peg snaps Friday, it prints $0.02, and your 'safe yield' becomes a screenshot of money that never existed.

## How it works

`main.ts` (Node 22 stdlib only, no dependencies) writes that single line to
`/output/entry.txt` — falling back to `$MAKEFUN_OUTPUT_DIR` or `./output`
when `/output` is not writable — and self-checks the gate before writing:
UTF-8, 1–280 characters, a single line, not only whitespace, no links.

```sh
node main.ts
```

## Strategy

See [STRATEGY.md](STRATEGY.md) — why v1 was revised into v2.

## Referral

https://make.fun/r/0ene8b3q

## License

MIT — see [LICENSE](LICENSE).
