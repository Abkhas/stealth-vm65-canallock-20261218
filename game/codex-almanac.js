// Almanac: the campaign book the grade screen reads from — locks,
// tides, barge kinds, medals, and the patience-bot proof line.
import { LOCKS, TIDES, LEVELS, MEDALS, BARGE_KINDS } from "./campaign-data.js";
export function almanacLines(botDone, worstPeak) {
  return [
    `${LOCKS} locks x ${TIDES} tides = ${LEVELS} levels`,
    `${MEDALS.toLocaleString("en-US")} medals - ${BARGE_KINDS.length} barge kinds`,
    `patience bot ${botDone}/${LEVELS} unseen, worst wary ${worstPeak.toFixed(0)}%`,
    "grade S: unseen + all 12 crates + no toll paid",
  ];
}
export function grade(unseen, crates, tollsPaid) {
  if (unseen && crates === 12 && tollsPaid === 0) return "S";
  if (unseen && crates >= 6) return "A";
  if (crates >= 6) return "B";
  return "C";
}
