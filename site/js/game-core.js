import { packs, rarities, species } from "./game-data.js";
import { simulateBattleProgress } from "./battle-core.js";
import { createInitialSave, isValidSave, migrateSave } from "./save-service.js";

const STYLE_MULTIPLIERS = { Rush: 1.12, Guard: 1.05, Control: 1.08, Combo: 1.1 };
const RARITY_POWER = { Common: 18, Uncommon: 22, Rare: 25, Epic: 30, Legendary: 36 };
const SPECIES_IDS = new Set(species.map((item) => item.id));

export { createInitialSave, isValidSave, migrateSave };

function addCredits(save, amount) {
  save.incremental.credits += amount;
}

export function rollPack(kind, random = Math.random) {
  const definition = packs[kind];
  if (!definition) throw new RangeError("Unknown pack type: " + kind);
  const rarityRoll = Math.min(0.999999999, Math.max(0, random())) * 100;
  let remainder = rarityRoll;
  let rarity = rarities[rarities.length - 1];
  for (let index = 0; index < definition.odds.length; index += 1) {
    remainder -= definition.odds[index];
    if (remainder < 0) { rarity = rarities[index]; break; }
  }
  const pool = species.filter((item) => item.rarity === rarity);
  if (!pool.length) throw new Error("No species configured for rarity: " + rarity);
  const creatureIndex = Math.min(pool.length - 1, Math.floor(Math.max(0, random()) * pool.length));
  return { id: pool[creatureIndex].id, rarity, kind };
}

export function getTeamPower(save) {
  const base = save.team.reduce((total, id) => total + (id ? (RARITY_POWER[species.find((item) => item.id === id)?.rarity] || 0) : 0), 0);
  return Math.round(base * (STYLE_MULTIPLIERS[save.style] || 1));
}

export function claimPendingReward(save) {
  const pending = save.pending;
  if (!pending || !SPECIES_IDS.has(pending.id)) return { claimed: false, reason: "no-pending" };
  if (save.owned[pending.id]) {
    save.fragments[pending.id] = (save.fragments[pending.id] || 0) + 5;
    addCredits(save, 45);
    save.pending = null;
    return { claimed: true, duplicate: true, id: pending.id, fragments: 5, credits: 45 };
  }
  save.owned[pending.id] = 1;
  const emptySlot = save.team.findIndex((id) => !id);
  if (emptySlot >= 0) save.team[emptySlot] = pending.id;
  save.pending = null;
  return { claimed: true, duplicate: false, id: pending.id, addedToTeam: emptySlot >= 0 };
}

export function applyOfflineRewards(save, now = Date.now()) {
  const previousTimestamp = save.incremental.lastSeenAt;
  const rawElapsedMs = Math.max(0, now - previousTimestamp);
  const elapsedMs = Math.min(8 * 60 * 60 * 1000, rawElapsedMs);
  const result = simulateBattleProgress(save.incremental, save.battle, save.team, save.style, elapsedMs);
  result.state.lastSeenAt = Math.max(previousTimestamp, now);
  save.incremental = result.state;
  save.battle = result.battle;
  save.lastSeen = result.state.lastSeenAt;
  return {
    elapsedMs,
    hours: Math.floor(elapsedMs / 3600000),
    credits: result.creditsEarned,
    mastery: result.masteryEarned,
    waves: result.wavesCompleted,
    bosses: result.bossesDefeated,
    stoppedBy: result.stoppedBy,
    capped: rawElapsedMs > 8 * 60 * 60 * 1000,
    clockMovedBackwards: now < previousTimestamp,
    battle: result.battle
  };
}

export function advanceActiveProgress(save, elapsedMs) {
  const result = simulateBattleProgress(save.incremental, save.battle, save.team, save.style, elapsedMs);
  save.incremental = result.state;
  save.battle = result.battle;
  return result;
}

export function simulateExpedition(save, random = Math.random) {
  const power = getTeamPower(save);
  const won = power >= 55;
  const credits = won ? Math.floor(250 + Math.max(0, Math.min(0.999999, random())) * 171) : 90;
  const xp = won ? 14 : 6;
  addCredits(save, credits);
  save.xp += xp;
  while (save.xp >= 100) { save.xp -= 100; save.level += 1; }
  return { won, power, credits, xp, level: save.level };
}
