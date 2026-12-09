import { initialSave, packs, species } from "./game-data.js";
import { createBattleState, isValidBattleState } from "./battle-core.js";
import {
  createIncrementalState,
  isValidIncrementalState
} from "./incremental-core.js";

const SPECIES_IDS = new Set(species.map((item) => item.id));
const STYLES = new Set(["Rush", "Guard", "Control", "Combo"]);

function validLegacyFields(value) {
  if (!Number.isFinite(value.gems) || value.gems < 0) return false;
  if (!Number.isInteger(value.level) || value.level < 1) return false;
  if (!Number.isFinite(value.xp) || value.xp < 0 || value.xp >= 100) return false;
  if (!value.owned || typeof value.owned !== "object" || Array.isArray(value.owned)) return false;
  if (!Array.isArray(value.team) || value.team.length !== 3) return false;
  if (!STYLES.has(value.style)) return false;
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

export function createInitialSave(now = Date.now()) {
  const save = structuredClone(initialSave);
  const legacyCredits = save.coins;
  delete save.coins;
  save.version = 2;
  save.battle = createBattleState();
  save.incremental = createIncrementalState(now);
  save.incremental.credits = legacyCredits;
  save.incremental.lastSeenAt = now;
  save.lastSeen = now;
  return save;
}

export function isValidSave(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  if (value.version !== 2 || !validLegacyFields(value) || !isValidBattleState(value.battle)) return false;
  if (!isValidIncrementalState(value.incremental)) return false;
  if (value.lastSeen !== value.incremental.lastSeenAt) return false;
  return true;
}

function inferBattleState(incremental) {
  const wave = incremental?.wave || 1;
  const bossesDefeated = wave > 45 ? 3 : wave > 25 ? 2 : wave > 10 ? 1 : 0;
  const chapter = bossesDefeated + 1;
  return { ...createBattleState(), chapter, unlockedChapters: chapter, bossesDefeated, enemiesDefeated: incremental?.wavesCompleted || 0 };
}

export function migrateSave(value, now = Date.now()) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  if (value.version === 2) {
    const upgraded = structuredClone(value);
    if (!upgraded.battle) upgraded.battle = inferBattleState(upgraded.incremental);
    return isValidSave(upgraded) ? upgraded : null;
  }
  if (value.version !== 1 || !validLegacyFields(value) || !Number.isFinite(value.coins) || value.coins < 0) return null;

  const migrated = {
    ...structuredClone(value),
    version: 2,
    battle: createBattleState(),
    incremental: createIncrementalState(Math.max(0, Math.min(now, value.lastSeen)))
  };
  delete migrated.coins;
  migrated.incremental.credits = value.coins;
  migrated.incremental.lastSeenAt = value.lastSeen;
  migrated.lastSeen = value.lastSeen;
  return isValidSave(migrated) ? migrated : null;
}
