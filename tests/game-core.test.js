import test from "node:test";
import assert from "node:assert/strict";
import { initialSave } from "../site/js/game-data.js";
import {
  advanceActiveProgress,
  applyOfflineRewards,
  claimPendingReward,
  createInitialSave,
  getTeamPower,
  isValidSave,
  migrateSave,
  rollPack,
  simulateExpedition
} from "../site/js/game-core.js";

test("new profile uses schema v2 and owns one authoritative incremental wallet", () => {
  const first = createInitialSave(1_000);
  const second = createInitialSave(1_000);
  assert.equal(isValidSave(first), true);
  assert.equal(first.version, 2);
  assert.equal(first.incremental.credits, 1400);
  assert.equal(first.coins, undefined);
  first.owned.aetherfox = 99;
  assert.equal(second.owned.aetherfox, 1);
  assert.equal(initialSave.owned.aetherfox, 1);
});

test("v1 migration preserves profile, collection, team, fragments, pending pack and coins", () => {
  const legacy = structuredClone(initialSave);
  legacy.coins = 987;
  legacy.fragments = { aetherfox: 12 };
  legacy.pending = { id: "emberhorn", kind: "field", duplicate: false };
  const migrated = migrateSave(legacy, 2_000);
  assert.ok(migrated);
  assert.equal(migrated.version, 2);
  assert.equal(migrated.incremental.credits, 987);
  assert.equal(migrated.incremental.mastery, 0);
  assert.deepEqual(migrated.team, legacy.team);
  assert.deepEqual(migrated.owned, legacy.owned);
  assert.deepEqual(migrated.fragments, legacy.fragments);
  assert.deepEqual(migrated.pending, legacy.pending);
  assert.equal(migrated.coins, undefined);
  assert.equal(isValidSave(migrated), true);
});

test("older v2 saves gain battle defaults without losing incremental progress", () => {
  const save = createInitialSave(1_000);
  save.incremental.credits = 777;
  save.incremental.wave = 30;
  save.incremental.wavesCompleted = 29;
  delete save.battle;
  const migrated = migrateSave(save, 2_000);
  assert.ok(migrated);
  assert.equal(migrated.incremental.credits, 777);
  assert.equal(migrated.battle.chapter, 3);
});

test("save validation rejects duplicate roster slots, unknown species and invalid incremental state", () => {
  const save = createInitialSave();
  save.team[1] = save.team[0];
  assert.equal(isValidSave(save), false);
  save.team = ["aetherfox", "mossling", "basaltide"];
  save.incremental.wave = 0;
  assert.equal(isValidSave(save), false);
});

test("pack rolls are deterministic at rarity boundaries and reject unknown pools", () => {
  const rolls = [0, 0];
  assert.deepEqual(rollPack("field", () => rolls.shift() ?? 0), { id: "mossling", rarity: "Common", kind: "field" });
  assert.equal(rollPack("relic", (() => { const values = [0.999, 0]; return () => values.shift() ?? 0; })()).rarity, "Legendary");
  assert.throws(() => rollPack("secret"), RangeError);
});

test("duplicate claim grants fragments and Credits, not a second wallet", () => {
  const save = createInitialSave();
  save.pending = { id: "aetherfox", kind: "field", duplicate: true };
  const result = claimPendingReward(save);
  assert.equal(result.duplicate, true);
  assert.equal(save.fragments.aetherfox, 5);
  assert.equal(save.incremental.credits, 1445);
  assert.equal(save.coins, undefined);
  assert.equal(save.pending, null);
});

test("new claim adds the creature to an empty roster slot only once", () => {
  const save = createInitialSave();
  save.team[2] = null;
  save.pending = { id: "emberhorn", kind: "field", duplicate: false };
  const result = claimPendingReward(save);
  assert.equal(result.duplicate, false);
  assert.equal(save.owned.emberhorn, 1);
  assert.equal(save.team[2], "emberhorn");
});

test("active and offline progress use the same incremental simulation", () => {
  const active = createInitialSave(1_000);
  const offline = createInitialSave(1_000);
  const activeResult = advanceActiveProgress(active, 60_000);
  const offlineResult = applyOfflineRewards(offline, 61_000);
  assert.equal(activeResult.wavesCompleted, offlineResult.waves);
  assert.ok(Math.abs(active.incremental.credits - offline.incremental.credits) < 1e-8);
  assert.ok(Math.abs(active.incremental.mastery - offline.incremental.mastery) < 1e-8);
});

test("offline progress is capped at eight hours and ignores clock rollback", () => {
  const save = createInitialSave(1_000_000);
  const capped = applyOfflineRewards(save, save.lastSeen + 20 * 3600000);
  assert.equal(capped.elapsedMs, 8 * 3600000);
  assert.equal(capped.capped, true);
  const timestamp = save.lastSeen;
  const rollback = applyOfflineRewards(save, timestamp - 3600000);
  assert.equal(rollback.elapsedMs, 0);
  assert.equal(rollback.clockMovedBackwards, true);
  assert.equal(save.lastSeen, timestamp);
});

test("legacy expedition awards Credits and converts XP to levels", () => {
  const save = createInitialSave();
  save.xp = 94;
  const result = simulateExpedition(save, () => 0.5);
  assert.equal(result.won, true);
  assert.equal(result.xp, 14);
  assert.equal(save.level, 2);
  assert.equal(save.xp, 8);
  assert.equal(result.credits, 335);
  assert.equal(save.incremental.credits, 1735);
});

test("team styles continue to affect the legacy squad power stat", () => {
  const save = createInitialSave();
  const rush = getTeamPower(save);
  save.style = "Guard";
  assert.ok(rush > getTeamPower(save));
});
