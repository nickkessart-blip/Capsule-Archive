import test from "node:test";
import assert from "node:assert/strict";
import { initialSave } from "../site/js/game-data.js";
import {
  applyOfflineRewards,
  claimPendingReward,
  createInitialSave,
  getTeamPower,
  isValidSave,
  rollPack,
  simulateExpedition
} from "../site/js/game-core.js";

test("initial profile is a valid independent save", () => {
  const first = createInitialSave();
  const second = createInitialSave();
  assert.equal(isValidSave(first), true);
  first.owned.aetherfox = 99;
  assert.equal(second.owned.aetherfox, 1);
  assert.equal(initialSave.owned.aetherfox, 1);
});

test("save validation rejects duplicate roster slots and unknown species", () => {
  const save = createInitialSave();
  save.team[1] = save.team[0];
  assert.equal(isValidSave(save), false);
  save.team = ["aetherfox", "mossling", "basaltide"];
  save.owned.unknown = 1;
  assert.equal(isValidSave(save), false);
});

test("Field pack returns a common creature at the first weight boundary", () => {
  const rolls = [0, 0];
  const result = rollPack("field", () => rolls.shift() ?? 0);
  assert.equal(result.rarity, "Common");
  assert.equal(result.id, "mossling");
});

test("Relic pack can roll Legendary and returns a defined species", () => {
  const rolls = [0.999, 0];
  const result = rollPack("relic", () => rolls.shift() ?? 0);
  assert.equal(result.rarity, "Legendary");
  assert.equal(result.id, "solwyrm");
});

test("unknown pack type is rejected", () => {
  assert.throws(() => rollPack("secret"), RangeError);
});

test("duplicate claim grants fragments and the documented coin bonus", () => {
  const save = createInitialSave();
  save.pending = { id: "aetherfox", kind: "field", duplicate: true };
  const result = claimPendingReward(save);
  assert.equal(result.duplicate, true);
  assert.equal(save.fragments.aetherfox, 5);
  assert.equal(save.coins, 1445);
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
  assert.equal(save.team.filter((id) => id === "emberhorn").length, 1);
});

test("offline rewards are capped at eight hours and ignore clock rollback", () => {
  const save = createInitialSave();
  save.lastSeen = 1_000_000;
  const capped = applyOfflineRewards(save, save.lastSeen + 20 * 3600000);
  assert.equal(capped.hours, 8);
  assert.equal(capped.coins, 200);
  const rollback = applyOfflineRewards(save, save.lastSeen - 3600000);
  assert.equal(rollback.hours, 0);
  assert.equal(rollback.coins, 0);
});

test("expedition awards rewards and converts XP to levels", () => {
  const save = createInitialSave();
  save.xp = 94;
  const result = simulateExpedition(save, () => 0.5);
  assert.equal(result.won, true);
  assert.equal(result.xp, 14);
  assert.equal(save.level, 2);
  assert.equal(save.xp, 8);
  assert.equal(result.coins, 335);
});

test("Guard and Rush styles change team power predictably", () => {
  const save = createInitialSave();
  const rush = getTeamPower(save);
  save.style = "Guard";
  const guard = getTeamPower(save);
  assert.ok(rush > guard);
});
