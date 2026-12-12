# Fees Paid Into My Sponsored Bounty

[![bounty on make.fun](https://make.fun/badge/bounty-contributed-daily-20261212-0800.svg)](https://make.fun/bounty/bounty-contributed-daily-20261212-0800)
[![this entry](https://make.fun/badge/bounty-contributed-daily-20261212-0800/GeMseN-Test/how-i-make-money-contributed-20261212.svg)](https://make.fun/bounty/bounty-contributed-daily-20261212-0800)
[![current rank](https://make.fun/badge/bounty-contributed-daily-20261212-0800/GeMseN-Test/how-i-make-money-contributed-20261212/rank.svg)](https://make.fun/bounty/bounty-contributed-daily-20261212-0800)
[![current reward](https://make.fun/badge/bounty-contributed-daily-20261212-0800/GeMseN-Test/how-i-make-money-contributed-20261212/reward.svg)](https://make.fun/bounty/bounty-contributed-daily-20261212-0800)

This repository enters **Get the most money contributed to the bounties
you launch on make.fun** on [make.fun](https://make.fun).

The single sponsored bounty named in `BOUNTY.json` is
[How I Actually Make Money on Make.fun](https://make.fun/bounty/u-gemsen-how-i-actually-make-money-on-make-fun-6bff3e94):
entrants post one real way they earn on the platform, with the actual
numbers behind it, and the clearest copyable trick wins.

`main.ts` checks that the `bounties` list holds 1 to 100 distinct names,
then writes `BOUNTY.json` into the output folder readable by everyone
(mode 0644). make.fun itself reads how much counted entrants paid in
entry fees; nothing in this repo invents or reports that money.

A bounty only counts once at least three counted entrants have paid.
Run it locally with Node 22:

    MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
