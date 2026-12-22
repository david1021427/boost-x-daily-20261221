# Boost X Daily Entry

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261221-2000.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261221-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261221-2000/david1021427/boost-x-daily-20261221/rank.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261221-2000/david1021427/boost-x-daily-20261221/reward.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000)

Entry repository for the make.fun Boost X Daily bounty
(`boost-x-daily-20261221-2000`).

`POSTS.json` lists the four public X posts submitted for this bounty.
`main.ts` validates that list (1-4 X post URLs) and copies `POSTS.json`
to the output directory. It uses only the Node.js standard library and
makes no network requests.

## Posts

1. https://x.com/David5010269400/status/2135109437589496016
2. https://x.com/David5010269400/status/2135109621350363372
3. https://x.com/David5010269400/status/2135109752485233101
4. https://x.com/David5010269400/status/2135109870231928935

## Run

Requires Node.js 22.18 or newer.

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

This reads `POSTS.json` from `MAKEFUN_BOT_DIR` (default `.`), validates it,
and writes it to `MAKEFUN_OUTPUT_DIR/POSTS.json` (default `out`), printing
the number of validated posts. Invalid input exits with a non-zero status.

## License

MIT, see [LICENSE](LICENSE).
