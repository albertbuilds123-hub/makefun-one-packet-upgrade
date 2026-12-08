# One Packet, One Genius Upgrade

[![Competition](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![Rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/albertbuilds123-hub/makefun-one-packet-upgrade/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![Reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/albertbuilds123-hub/makefun-one-packet-upgrade/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)

An entry for the [One Packet, One Genius Upgrade](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 1 paid place.

`main.ts` (Node 22, standard library only) writes one sentence proposing the single best instant-noodle upgrade to `/output/entry.txt`, in 172 characters:

> Bloom the seasoning sachet in brown butter with smashed garlic and miso, then pour the broth over — the noodles arrive glossy, nutty, smelling like a ramen bar at midnight.

The upgrade is real and kitchen-plausible tonight, it is vivid (glossy, nutty, the ramen-bar smell), and it goes past the obvious egg, cheese or chili oil addition the judge is told to discount.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 180 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
