// THE CANAL LOCK engine: canvas stealth. Cross the lock chamber
// unseen: lift 12 crates, then slip through the gate. Mara's cone
// hunts the dotted belief ghost your wet prints point to; sluice
// water lifts the barge so your hull cover slides; bank/carry/wait
// are priced on signs in the scene. WASD move, Shift dash (loud),
// E duck behind hull, Q pin toss x3, F crank sluice x2 (-$15),
// 1 BANK, 2 CARRY, 3 WAIT, R retry, N next level.
import { levelSpec, LEVELS } from "./campaign-data.js";
import { BeliefGhost } from "./belief-ghost.js";
import { SluiceWater } from "./sluice-water.js";
import { WARDENS, coolWary, seenRate } from "./warden-patrols.js";
import { SIGNS, settle } from "./lock-economy.js";
import { grade } from "./codex-almanac.js";

const cv = document.getElementById("game"), ctx = cv.getContext("2d");
let level = 0, spec, player, ghost, sluice, wardens, state, keys = {}, msg = "";
function reset() {
  spec = levelSpec(Math.floor(level / 8) % 54, level % 8);
  player = { x: 90, y: 470, crates: 0, hidden: false, caught: false, done: false };
  ghost = new BeliefGhost(); sluice = new SluiceWater(spec.sluicePeriod);
  wardens = WARDENS.map((w, i) => ({ ...w, x: 300 + i * 170, y: i % 2 ? 500 : 130,
    angle: i % 2 ? -1.2 : 1.2, phase: i * 1.7 }));
  state = { tolls: 0, pins: 3, cranks: 2, choice: null, t: 0 };
  msg = "Lift the 12 crates, then slip through the lock gate unseen.";
}
addEventListener("keydown", e => { keys[e.key.toLowerCase()] = true; act(e.key); });
addEventListener("keyup", e => keys[e.key.toLowerCase()] = false);
function act(k) {
  if (k === "r" || k === "R") reset();
  if ((k === "n" || k === "N") && player.done) { level = (level + 1) % LEVELS; reset(); }
  if (k === "e" || k === "E") player.hidden = !player.hidden;
  if ((k === "q" || k === "Q") && state.pins > 0) {
    state.pins--; ghost.plant(player.x + 180, player.y - 140, 0.9);
    msg = "Pin clinks on stone — Mara hunts the ghost, not you.";
  }
  if ((k === "f" || k === "F") && state.cranks > 0) {
    state.cranks--; state.tolls += 15; sluice.crank();
    msg = "Sluice cranked (-$15): the water cycle reverses, cover slides back.";
  }
  const sign = SIGNS.find(s => s.key === k);
  if (sign && player.crates > 0) {
    state.choice = k;
    if (k === "3") { state.tolls += 18; msg = "WAIT: toll -$18, water lifts the barge cover."; }
    else msg = `${sign.verb} ${sign.crates} crates, seen ${sign.seen}% — ${sign.note}.`;
  }
}
function inCone(w) {
  const dx = player.x - w.x, dy = player.y - w.y, d = Math.hypot(dx, dy);
  if (d > 300 || player.hidden) return false;
  let a = Math.atan2(dy, dx) - w.angle;
  while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI;
  return Math.abs(a) < 0.42;
}
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!player.caught && !player.done) {
    const sp = (keys["shift"] ? 230 : 140) * dt;
    if (keys["w"] || keys["arrowup"]) player.y -= sp;
    if (keys["s"] || keys["arrowdown"]) player.y += sp;
    if (keys["a"] || keys["arrowleft"]) player.x -= sp;
    if (keys["d"] || keys["arrowright"]) player.x += sp;
    player.x = Math.max(30, Math.min(990, player.x));
    player.y = Math.max(90, Math.min(560, player.y));
    if (player.crates === 0 && Math.hypot(player.x - 210, player.y - 470) < 46) {
      player.crates = 12; msg = "12 crates lifted. BANK 6 safe, or CARRY 12 past Mara?";
    }
    if (player.crates > 0 && player.x > 920 && player.y > 240 && player.y < 420) {
      player.done = true;
      const kept = settle(state.choice || "2", false) - state.tolls;
      msg = `Through the gate unseen — grade ${grade(true, player.crates, state.tolls)}, kept $${kept}. N next level.`;
    }
  }
  sluice.tick(dt); ghost.stale(dt); state.t += dt;
  for (const w of wardens) {
    w.angle += Math.sin(state.t / w.turn + w.phase) * dt * 0.9;
    const seen = inCone(w);
    w.wary = seen ? Math.min(100, w.wary + seenRate(true, player.crates === 12) * dt)
                  : coolWary(w.wary, dt, player.hidden || !seen);
    if (w.wary >= 100 && !player.done) { player.caught = true; msg = `${w.name} caught you — lose all. R retry.`; }
  }
  draw(); requestAnimationFrame(frame);
}
function draw() {
  ctx.fillStyle = "#bfe3f2"; ctx.fillRect(0, 0, 1024, 640);            // dawn sky
  ctx.fillStyle = "#8fc7a8"; ctx.fillRect(0, 70, 1024, 90);            // far towpath
  ctx.fillStyle = "#3f8fb5"; ctx.fillRect(0, 160, 1024, 300);          // canal water
  ctx.fillStyle = "#a8d8c8"; ctx.fillRect(0, 460, 1024, 180);          // near towpath
  const lift = sluice.bargeOffset(spec.waterRise);
  ctx.fillStyle = "#7a4a2b"; ctx.fillRect(380 + lift, 250, 300, 90);  // barge hull cover
  ctx.fillStyle = "#a06a3b"; ctx.fillRect(400 + lift, 225, 260, 30);
  ctx.fillStyle = "#5b3a22"; ctx.fillRect(920, 200, 70, 240);          // lock gate exit
  ctx.fillStyle = "#ffd75e"; ctx.font = "bold 20px sans-serif";
  ctx.fillText("LOCK GATE →", 880, 190);
  for (const w of wardens) {                                           // cones
    ctx.fillStyle = "rgba(255,190,40,0.45)";
    ctx.beginPath(); ctx.moveTo(w.x, w.y);
    ctx.arc(w.x, w.y, 300, w.angle - 0.42, w.angle + 0.42); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#26324a"; ctx.beginPath(); ctx.arc(w.x, w.y, 16, 0, 7); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "bold 13px sans-serif";
    ctx.fillText(`${w.name} ${Math.round(w.wary)}%`, w.x - 30, w.y - 24);
  }
  if (ghost.confidence > 0.05) {                                       // belief ghost
    ctx.strokeStyle = "#e23b3b"; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.arc(ghost.x, ghost.y, 20, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "#e23b3b"; ctx.font = "bold 15px sans-serif";
    ctx.fillText("MARA thinks: HERE ✗", ghost.x - 70, ghost.y - 30);
  }
  ctx.fillStyle = player.hidden ? "#2e7d5b" : "#d94f30";               // courier
  ctx.beginPath(); ctx.arc(player.x, player.y, 15, 0, 7); ctx.fill();
  ctx.fillStyle = "#26324a"; ctx.font = "bold 17px sans-serif";
  ctx.fillText(`THE CANAL LOCK · level ${level + 1}/${LEVELS} · crates ${player.crates}/12 · water ${(sluice.level * 100) | 0}%`, 24, 36);
  ctx.font = "15px sans-serif"; ctx.fillText(msg, 24, 616);
  SIGNS.forEach((s, i) => ctx.fillText(`${s.key} ${s.verb} seen ${s.seen}% ${s.note}`, 24 + i * 340, 590));
}
reset(); requestAnimationFrame(frame);
