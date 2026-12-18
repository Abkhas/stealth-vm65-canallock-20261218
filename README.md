# THE CANAL LOCK

[![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm65-canallock-20261218/rank.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm65-canallock-20261218/reward.svg)](https://make.fun/c/best-stealth-game-20261216-1200)

**Raise the water, move your cover — Mara hunts the ghost.**
You are the dawn crate-runner crossing a canal lock chamber. Your
wet boot prints point to a dotted belief ghost where Mara the
lock-warden thinks you are, while you slip behind the moored
barge. The sluice fills and drains on a cycle painted as a gauge
on the lock wall: rising water lifts the barge and slides its
hull, so your cover moves. Two steps: lift the 12 crates, then
slip through the lock gate unseen.

Every crossing is priced on wooden signs in the scene before you
commit: **1 BANK 6 crates, seen 0%, keep $210 safe**, or **2 CARRY
all 12 past Mara, seen 16%, $420 — caught loses the lot**, or
**3 WAIT for the sluice, toll −$18, water lifts your cover**. No
free safe move. Four named wardens with learnable timers: Mara
hunts the ghost (turns 1.4 s), Bram nods off (0.8 s), Sela turns
on the gate beam (1.4 s), Ivo walks the towpath (2.1 s). A near
miss is recoverable: duck behind the hull and wary cools
76% → 16% in 6 s. Tricks: E duck behind hull, Q mooring-pin toss
×3 (noise 4), F crank the sluice ×2 (−$15, cycle reverses).

**432 levels (54 locks × 8 tides), 1,296 medals, 24 barge
kinds** — every count summed from the campaign data by
`tools/verify.mjs`, which also runs a patience bot (wait behind
the hull, cross as the water lifts the cover while cones hunt the
ghost, never dash) through **all 432 levels unseen**, worst wary
peak 76.0%.

Play: WASD/arrows move, Shift dash (loud), E duck, Q pin toss,
F crank sluice, 1 BANK, 2 CARRY, 3 WAIT, R retry, N next level.
Serve the folder and open `game/index.html` in a desktop browser;
no network, no build. Verify with `node tools/verify.mjs`;
re-render the judge screenshots with
`python3 tools/render-screenshots.py`.
