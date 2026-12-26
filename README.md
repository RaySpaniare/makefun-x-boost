# X Boost Entry

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261225-2000.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000)
[![Leaderboard rank](https://make.fun/badge/boost-x-daily-20261225-2000/RaySpaniare/makefun-x-boost/rank.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000/leaderboard)
[![Reward](https://make.fun/badge/boost-x-daily-20261225-2000/RaySpaniare/makefun-x-boost/reward.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000)

This repository holds four public X quote posts for the December 25–26 boost
round. `POSTS.json` lists their direct links in posting order. The four posts
quote different eligible originals from one public X account.

## Run locally

Use Node.js 22.18 or newer. Set `MAKEFUN_OUTPUT_DIR` to a writable output folder
and run `node main.ts`. The entrypoint validates the manifest and writes
`POSTS.json` to that folder. An empty manifest is rejected until posts are added.
