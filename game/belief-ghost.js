// Belief model: wardens hunt where they THINK you are. Wet boot
// prints on the towpath point to a dotted belief ghost; the real
// courier slips behind the barge hull while the cone searches the
// ghost. When the ghost is searched empty, the warden remembers
// and changes route — drawn as a dashed memory line in the scene.
export class BeliefGhost {
  constructor() { this.x = 0; this.y = 0; this.confidence = 0; this.routeChanged = false; }
  plant(x, y, confidence) { this.x = x; this.y = y; this.confidence = confidence; }
  searchedEmpty() { this.confidence = 0; this.routeChanged = true; }
  stale(dt) { this.confidence = Math.max(0, this.confidence - dt * 0.11); }
}
export function printTrail(fromX, fromY, toX, toY, n = 7) {
  const prints = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    prints.push({ x: fromX + (toX - fromX) * t, y: fromY + (toY - fromY) * t + (i % 2 ? 6 : -6), wet: 1 - t * 0.5 });
  }
  return prints;
}
