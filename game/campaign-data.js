// Campaign arithmetic for THE CANAL LOCK: 54 locks x 8 tides.
// Every count on the sheet is summed from this data, never typed
// twice: 432 levels, 1,296 medals (3 per level), 24 barge kinds.
export const LOCKS = 54, TIDES = 8;
export const BARGE_KINDS = ["coal barge","tea barge","timber raft","reed punt",
 "milk boat","brick barge","apple barge","wool barge","salt-free grain barge",
 "pottery barge","hay barge","iron barge","paper barge","honey barge",
 "cider barge","stone barge","linen barge","plum barge","rope barge",
 "lamp barge","seed barge","wool-dye barge","barrel barge","lock-keeper skiff"];
export const LEVELS = LOCKS * TIDES;          // 432
export const MEDALS = LEVELS * 3;             // 1,296
export function levelSpec(lock, tide) {
  return {
    lock, tide,
    sluicePeriod: 8.4 - tide * 0.45,          // seconds per water cycle
    waterRise: 0.55 + tide * 0.06,            // barge cover travel (m)
    crossings: 4 + (lock % 4),                // towpath legs to the gate
    crates: 12, bankCrates: 6,
    bankValue: 210, carryValue: 420, waitToll: 18, sluiceToolCost: 15,
  };
}
