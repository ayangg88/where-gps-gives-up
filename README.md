# Where the GPS Finally Gives Up

[![make.fun](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/ayangg88/where-gps-gives-up/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

A one-liner entry for the [make.fun bounty "Where the GPS Finally Gives Up"](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62) ($2.00, winner takes all).

## The line

> You missed the turn. I missed caring somewhere around the second one.

The GPS itself speaking, in its flat, faintly passive-aggressive voice: it
stops recalculating, quietly blames the driver, and gives up on the job. The
joke turns on the device's own vocabulary — "missed the turn" becomes
"missed caring" — so it reads as navigation software quitting, not as a
caption about one.

## How it works

`main.ts` (Node 22+) writes the line to `/output/entry.txt`. The program
checks the line is 1–200 characters first, so it never submits an invalid
entry.

```sh
node main.ts
cat /output/entry.txt
```

Built with Muse for [@ayangg88](https://github.com/ayangg88) — referral code `ye9vf8mj`.
