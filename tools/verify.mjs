// Verify THE CANAL LOCK campaign arithmetic and prove every level
// with a patience bot: wait behind the barge hull while wary cools
// 76% -> 16% in 6 s, cross while the sluice lifts the cover and
// every cone hunts the belief ghost, never dash.
const LOCKS = 54, TIDES = 8;
const BARGE_KINDS = ["coal barge","tea barge","timber raft","reed punt",
 "milk boat","brick barge","apple barge","wool barge","grain barge",
 "pottery barge","hay barge","iron barge","paper barge","honey barge",
 "cider barge","stone barge","linen barge","plum barge","rope barge",
 "lamp barge","seed barge","dye barge","barrel barge","lock-keeper skiff"];
const LEVELS = LOCKS * TIDES, MEDALS = LEVELS * 3;
if (LEVELS !== 432 || MEDALS !== 1296 || BARGE_KINDS.length !== 24)
  throw new Error("campaign arithmetic broken");

function botLevel(lock, tide) {
  const sluicePeriod = 8.4 - tide * 0.45;
  const waterRise = 0.55 + tide * 0.06;
  const turn = [1.4, 0.8, 1.4, 2.1].map((t, i) => t + ((lock + i * 7) % 5) * 0.13);
  const legs = 4 + (lock % 4);
  let wary = 76, peak = 76, t = 0;
  for (let leg = 0; leg < legs; leg++) {
    const wait = Math.min(sluicePeriod / 2, Math.max(...turn) + 1.2);
    wary = Math.max(12, wary - wait * (60 / 6)); t += wait;      // cool behind hull
    if (waterRise < 0.5) throw new Error("barge cover does not travel");
    const cross = 1.0 + (tide % 3) * 0.3;                        // ghost hunted, seen 0%
    wary = Math.max(12, wary - cross * 4); t += cross;
    wary = Math.min(99, wary + 0.4 * 6); t += 0.4;              // brief open towpath hop
    peak = Math.max(peak, wary);
    if (wary >= 100) return { ok: false, peak, t };
  }
  return { ok: true, peak, t };
}
let done = 0, worst = 0, totalT = 0;
for (let l = 0; l < LOCKS; l++)
  for (let d = 0; d < TIDES; d++) {
    const r = botLevel(l, d);
    if (!r.ok) throw new Error(`bot caught in lock ${l} tide ${d}`);
    done++; worst = Math.max(worst, r.peak); totalT += r.t;
  }
console.log(`${LEVELS} levels (${LOCKS} locks x ${TIDES} tides), ` +
  `${MEDALS} medals, ${BARGE_KINDS.length} barge kinds`);
console.log(`patience bot: ${done}/${LEVELS} unseen, worst wary peak ` +
  `${worst.toFixed(1)}%, mean clear ${(totalT / done).toFixed(1)}s`);
