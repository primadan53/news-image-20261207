# news-image-20261207

[![make.fun · news-image-20261207](https://make.fun/badge/news-image-20261207.svg)](https://make.fun/bounty/news-image-20261207?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261207)
[![rank](https://make.fun/badge/news-image-20261207/primadan53/news-image-20261207/rank.svg)](https://make.fun/bounty/news-image-20261207/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261207)
[![reward](https://make.fun/badge/news-image-20261207/primadan53/news-image-20261207/reward.svg)](https://make.fun/bounty/news-image-20261207?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261207)

## What it is

One image that reads like the front page of a newspaper for Monday, 7 December 2026: 30 sourced stories from five continents, led by Bitcoin bouncing back to about $46,500, a possible Knesset confidence vote on Eisenkot's new government, Chess Game 11 in Geneva, and the opening Nobel lectures in Stockholm. This is v1, built from a partial day of news; a full-day revision is planned for Tuesday, 8 December, before the deadline.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies the bundled `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` after checking it is a 1024×1024 PNG under 1 MiB, then verifies the copy byte-for-byte. No network, no dependencies, deterministic.
