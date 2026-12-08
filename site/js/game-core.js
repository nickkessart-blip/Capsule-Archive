import { initialSave, packs, rarities, species } from "./game-data.js";

const STYLE_MULTIPLIERS = { Rush: 1.12, Guard: 1.05, Control: 1.08, Combo: 1.1 };
const RARITY_POWER = { Common: 18, Uncommon: 22, Rare: 25, Epic: 30, Legendary: 36 };
const SPECIES_IDS = new Set(species.map((item) => item.id));

export function createInitialSave() {
  return structuredClone(initialSave);
}

export function isValidSave(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  if (value.version !== 1) return false;
  if (!Number.isFinite(value.coins) || value.coins < 0) return false;
  if (!Number.isFinite(value.gems) || value.gems < 0) return false;
  if (!Number.isInteger(value.level) || value.level < 1) return false;
  if (!Number.isFinite(value.xp) || value.xp < 0 || value.xp >= 100) return false;
  if (!value.owned || typeof value.owned !== "object" || Array.isArray(value.owned)) return false;
  if (!Array.isArray(value.team) || value.team.length !== 3) return false;
  if (!Object.hasOwn(STYLE_MULTIPLIERS, value.style)) return false;
  if (!Number.isFinite(value.lastSeen) || value.lastSeen < 0) return false;

  for (const [id, quantity] of Object.entries(value.owned)) {
    if (!SPECIES_IDS.has(id) || !Number.isInteger(quantity) || quantity < 1) return false;
  }
  const occupied = value.team.filter(Boolean);
  if (new Set(occupied).size !== occupied.length) return false;
  if (occupied.some((id) => !SPECIES_IDS.has(id) || !value.owned[id])) return false;
  if (!value.fragments || typeof value.fragments !== "object" || Array.isArray(value.fragments)) return false;
  for (const [id, amount] of Object.entries(value.fragments)) {
    if (!SPECIES_IDS.has(id) || !Number.isInteger(amount) || amount < 0) return false;
  }
  if (value.pending !== null) {
    if (!value.pending || !SPECIES_IDS.has(value.pending.id) || !Object.hasOwn(packs, value.pending.kind)) return false;
    if (typeof value.pending.duplicate !== "boolean") return false;
  }
  return true;
}

export function rollPack(kind, random = Math.random) {
  const definition = packs[kind];
  if (!definition) throw new RangeError("Unknown pack type: " + kind);
  const rarityRoll = Math.min(0.999999999, Math.max(0, random())) * 100;
  let remainder = rarityRoll;
  let rarity = rarities[rarities.length - 1];
  for (let index = 0; index < definition.odds.length; index += 1) {
    remainder -= definition.odds[index];
    if (remainder < 0) {
      rarity = rarities[index];
      break;
    }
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
    save.coins += 45;
    save.pending = null;
    return { claimed: true, duplicate: true, id: pending.id, fragments: 5, coins: 45 };
  }

  save.owned[pending.id] = 1;
  const emptySlot = save.team.findIndex((id) => !id);
  if (emptySlot >= 0) save.team[emptySlot] = pending.id;
  save.pending = null;
  return { claimed: true, duplicate: false, id: pending.id, addedToTeam: emptySlot >= 0 };
}

export function applyOfflineRewards(save, now = Date.now()) {
  const elapsed = Math.max(0, Math.min(8 * 60 * 60 * 1000, now - (save.lastSeen || now)));
  const hours = Math.floor(elapsed / 3600000);
  const coins = hours * 25;
  save.coins += coins;
  save.lastSeen = now;
  return { elapsedMs: elapsed, hours, coins };
}

export function simulateExpedition(save, random = Math.random) {
  const power = getTeamPower(save);
  const won = power >= 55;
  const coins = won ? Math.floor(250 + Math.max(0, Math.min(0.999999, random())) * 171) : 90;
  const xp = won ? 14 : 6;
  save.coins += coins;
  save.xp += xp;
  while (save.xp >= 100) {
    save.xp -= 100;
    save.level += 1;
  }
  return { won, power, coins, xp, level: save.level };
}
