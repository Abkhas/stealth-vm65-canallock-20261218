// Four named lock-wardens with learnable timers. Mara hunts the
// belief ghost; Bram nods off; Sela turns on the gate beam; Ivo
// walks the towpath. Wary % rises in a cone, cools 76% -> 16% in
// 6 s once the barge hull breaks the sight line (near-miss save).
export const WARDENS = [
  { name: "MARA", role: "hunts the ghost", turn: 1.4, wary: 76 },
  { name: "BRAM", role: "nods off",        turn: 0.8, wary: 22 },
  { name: "SELA", role: "turns on beam",   turn: 1.4, wary: 41 },
  { name: "IVO",  role: "walks towpath",   turn: 2.1, wary: 35 },
];
export const COOL_FROM = 76, COOL_TO = 16, COOL_SECONDS = 6;
export function coolWary(wary, dt, hidden) {
  if (!hidden) return wary;
  return Math.max(12, wary - dt * ((COOL_FROM - COOL_TO) / COOL_SECONDS));
}
export function seenRate(inCone, carryingAll) {
  if (!inCone) return 0;
  return carryingAll ? 16 : 9; // %/s — 12 crates are harder to hide
}
