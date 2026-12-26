# X Boost Entry

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261225-2000.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000)
[![Leaderboard rank](https://make.fun/badge/boost-x-daily-20261225-2000/RaySpaniare/makefun-x-boost/rank.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000/leaderboard)
[![Reward](https://make.fun/badge/boost-x-daily-20261225-2000/RaySpaniare/makefun-x-boost/reward.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000)

This repository holds the public X post links for the December 25–26 boost round.
Replace the empty list in `POSTS.json` with the direct links to one to four
published quotes or replies, all from the entrant's public X account.
Each post in the list must address a different eligible original.

## Run locally

Use Node.js 22.18 or newer. Set `MAKEFUN_OUTPUT_DIR` to a writable output folder
and run `node main.ts`. The entrypoint validates the manifest and writes
`POSTS.json` to that folder. An empty manifest is rejected until posts are added.
