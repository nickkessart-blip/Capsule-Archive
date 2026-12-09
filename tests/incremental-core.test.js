import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_INCREMENTAL_CONFIG,
  applyOfflineProgress,
  calculateIncrementalRates,
  createIncrementalState,
  getUpgradeCost,
  isValidIncrementalState,
  purchaseIncrementalUpgrade,
  simulateIncrementalProgress
} from "../site/js/incremental-core.js";

test("new incremental state has separate currencies and a valid simulation clock", () => {
  const state = createIncrementalState(1_000);
  assert.equal(isValidIncrementalState(state), true);
  assert.equal(state.credits, 0);
  assert.equal(state.mastery, 0);
  assert.equal(state.wave, 1);
  assert.equal(state.lastSeenAt, 1_000);
});

test("upgrade costs grow exponentially by level", () => {
  const state = createIncrementalState(0);
  const first = getUpgradeCost(state, "combatPower");
  state.upgrades.combatPower = 1;
  const second = getUpgradeCost(state, "combatPower");
  assert.equal(first, 40);
  assert.equal(second, Math.ceil(40 * 1.18));
  assert.ok(second > first);
});

test("unknown upgrades and malformed states are rejected", () => {
  const state = createIncrementalState(0);
  assert.throws(() => getUpgradeCost(state, "not-an-upgrade"), RangeError);
  assert.equal(isValidIncrementalState({ ...state, wave: 0 }), false);
  assert.equal(isValidIncrementalState({ ...state, upgrades: { combatPower: -1 } }), false);
});

test("rates expose both resource income and time to the next wave", () => {
  const state = createIncrementalState(0);
  const rates = calculateIncrementalRates(state);
  assert.equal(rates.waveDurationSeconds, 20);
  assert.equal(rates.secondsToNextWave, 20);
  assert.equal(rates.creditsPerWave, 18);
  assert.equal(rates.creditsPerSecond, 0.9);
  assert.equal(rates.masteryPerWave, 2);
});

test("partial progress creates credits without prematurely awarding wave mastery", () => {
  const state = createIncrementalState(0);
  const result = simulateIncrementalProgress(state, 10_000);
  assert.equal(result.wavesCompleted, 0);
  assert.equal(result.creditsEarned, 9);
  assert.equal(result.masteryEarned, 0);
  assert.equal(result.state.waveProgressSeconds, 10);
  assert.equal(state.credits, 0, "simulation must not mutate the source save");
});

test("completing a wave awards mastery and advances the incremental loop", () => {
  const state = createIncrementalState(0);
  const result = simulateIncrementalProgress(state, 20_000);
  assert.equal(result.wavesCompleted, 1);
  assert.equal(result.creditsEarned, 18);
  assert.equal(result.masteryEarned, 2);
  assert.equal(result.state.wave, 2);
  assert.equal(result.state.wavesCompleted, 1);
  assert.equal(result.state.waveProgressSeconds, 0);
});

test("combat, credit and mastery upgrades have distinct effects", () => {
  const state = createIncrementalState(0);
  state.credits = 1_000;
  state.mastery = 100;
  const base = calculateIncrementalRates(state);
  const combat = purchaseIncrementalUpgrade(state, "combatPower");
  const credit = purchaseIncrementalUpgrade(state, "creditYield");
  const mastery = purchaseIncrementalUpgrade(state, "masteryYield");
  assert.equal(combat.purchased, true);
  assert.equal(credit.purchased, true);
  assert.equal(mastery.purchased, true);
  assert.equal(mastery.currency, "mastery");
  assert.equal(mastery.state.mastery, 90);
  assert.ok(calculateIncrementalRates(combat.state).waveDurationSeconds < base.waveDurationSeconds);
  assert.ok(calculateIncrementalRates(credit.state).creditsPerWave > base.creditsPerWave);
  assert.ok(calculateIncrementalRates(mastery.state).masteryPerWave > base.masteryPerWave);
});

test("unaffordable upgrade does not consume credits", () => {
  const state = createIncrementalState(0);
  const result = purchaseIncrementalUpgrade(state, "combatPower");
  assert.equal(result.purchased, false);
  assert.equal(result.reason, "insufficient-credits");
  assert.equal(result.state.credits, 0);
  assert.equal(result.state.upgrades.combatPower, 0);
});

test("offline progress is capped and uses the same incremental simulation", () => {
  const state = createIncrementalState(1_000_000);
  const result = applyOfflineProgress(state, state.lastSeenAt + 20 * 60 * 60 * 1000);
  assert.equal(result.elapsedMs, DEFAULT_INCREMENTAL_CONFIG.offlineCapMs);
  assert.equal(result.capped, true);
  assert.equal(result.state.lastSeenAt, state.lastSeenAt + 20 * 60 * 60 * 1000);
  assert.ok(result.creditsEarned > 0);
  assert.ok(result.wavesCompleted > 0);
});

test("clock rollback grants no offline progress and never moves the save clock backwards", () => {
  const state = createIncrementalState(5_000_000);
  const result = applyOfflineProgress(state, 4_000_000);
  assert.equal(result.elapsedMs, 0);
  assert.equal(result.clockMovedBackwards, true);
  assert.equal(result.creditsEarned, 0);
  assert.equal(result.state.lastSeenAt, 5_000_000);
});

test("same state and elapsed time produce deterministic outcomes", () => {
  const state = createIncrementalState(0);
  const first = simulateIncrementalProgress(state, 2 * 60 * 60 * 1000);
  const second = simulateIncrementalProgress(state, 2 * 60 * 60 * 1000);
  assert.deepEqual(first, second);
});
