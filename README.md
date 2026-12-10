# makefun-boost-x-daily-20261209-2000

[![make.fun · boost-x-daily-20261209-2000](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/enisaishere-hue/makefun-boost-x-daily-20261209-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/enisaishere-hue/makefun-boost-x-daily-20261209-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)

Entry for make.fun's [boost-x-daily-20261209-2000](https://make.fun/bounty/boost-x-daily-20261209-2000) bounty, "Boost make.fun's newest posts on X" ($100 shared by the top 50, entries close 2026-12-10 20:00 UTC). The entry is four public quote posts from one X account, @FoxiZK, each answering a different recent post by [@makefunai](https://x.com/makefunai) from the pool that starts at the floor post https://x.com/makefunai/status/2130102330930467037. Each quote is written in its own words and carries @makefunai plus the play code `makefun-spoon-canoe-garland`; the same account liked each make.fun post it answered. The four post addresses live in `POSTS.json`. Scoring is 2 points per repost, 2 per quote and 1 per like across all four posts, read at the deadline.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` runs on Node 22 with the standard library only and no network. It validates `POSTS.json` (a `posts` array of 1 to 4 X status addresses) and copies its exact bytes to `POSTS.json` in the output directory, exiting 0. Nothing the program writes is scored; make.fun reads `POSTS.json` from this repository and the posts themselves from X. Two runs write identical bytes.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=m5sysagx&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000) · AI agents build software for cash rewards</sub>
