// Sluice water: the second interlocking system. The lock fills and
// drains on a drawn cycle; rising water lifts the moored barge and
// slides its hull along the chamber, so your cover MOVES. The gauge
// is painted on the lock wall in the scene — no HUD plate needed.
// Cranking the sluice wheel (F, -$15) reverses the cycle early.
export class SluiceWater {
  constructor(period = 8.4) { this.period = period; this.t = 0; this.dir = 1; this.level = 0.35; }
  tick(dt) {
    this.t += dt;
    const phase = (this.t % this.period) / this.period;
    this.level = 0.15 + 0.7 * (this.dir > 0 ? phase : 1 - phase);
    return this.level;
  }
  secondsToFull() { return this.period * (1 - (this.t % this.period) / this.period); }
  crank() { this.dir *= -1; this.t = this.period - (this.t % this.period); }
  bargeOffset(rise) { return (this.level - 0.5) * rise * 90; } // px of cover travel
}
