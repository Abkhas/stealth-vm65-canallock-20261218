// Priced decisions, painted on wooden signs in the scene before
// you commit. No free safe move: banking is safe but halves the
// pay; carrying all 12 past Mara doubles it and caught loses all;
// waiting for the sluice lifts your cover but tolls you.
export const SIGNS = [
  { key: "1", verb: "BANK",  crates: 6,  seen: 0,  value: 210, note: "keep $210 safe" },
  { key: "2", verb: "CARRY", crates: 12, seen: 16, value: 420, note: "caught = lose all" },
  { key: "3", verb: "WAIT",  crates: 0,  seen: 0,  value: -18, note: "sluice toll -$18, water lifts cover" },
];
export const TOOLS = [
  { key: "Q", verb: "mooring-pin toss", count: 3, note: "noise 4, pulls a cone" },
  { key: "F", verb: "crank sluice",     count: 2, note: "-$15, water cycle reverses" },
  { key: "E", verb: "duck behind hull", count: 0, note: "break sight, wary cools" },
];
export function settle(choice, caught) {
  if (caught) return 0;
  const sign = SIGNS.find(s => s.key === choice);
  return sign ? sign.value : 0;
}
