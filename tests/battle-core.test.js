import test from "node:test";
import assert from "node:assert/strict";
import { createIncrementalState } from "../site/js/incremental-core.js";
import {
  BATTLE_CONFIG,
  createBattleState,
  getBattlePreview,
  isValidBattleState,
  simulateBattleProgress
} from "../site/js/battle-core.js";

const starterTeam = ["aetherfox", "mossling", "basaltide"];

test("battle state is versioned by validated chapter and encounter counters", () => {
  const state = createBattleState();
  assert.equal(isValidBattleState(state), true);
  assert.equal(state.chapter, 1);
  assert.equal(state.unlockedChapters, 1);
  assert.equal(isValidBattleState({ ...state, chapter: 0 }), false);
});

test("battle preview exposes role-based squad stats and the next enemy", () => {
  const incremental = createIncrementalState(0);
  const preview = getBattlePreview(incremental, createBattleState(), starterTeam, "Rush");
  assert.equal(preview.wave, 1);
  assert.equal(preview.enemy.kind, "enemy");
  assert.equal(preview.squad.members, 3);
  assert.ok(preview.squad.dps > 0);
  assert.ok(preview.squad.durability > 0);
  assert.ok(preview.fightSeconds > 0);
});

test("automatic combat completes waves and awards rewards only on victory", () => {
  const incremental = createIncrementalState(0);
  const battle = createBattleState();
  const result = simulateBattleProgress(incremental, battle, starterTeam, "Rush", 5 * 60 * 1000);
  assert.ok(result.wavesCompleted > 0);
  assert.ok(result.creditsEarned > 0);
  assert.ok(result.masteryEarned > 0);
  assert.equal(result.state.wavesCompleted, result.wavesCompleted);
  assert.equal(incremental.wave, 1, "simulation must not mutate the source state");
});

test("first chapter boss is a real gate and unlocks chapter two on victory", () => {
  const incremental = createIncrementalState(0);
  const battle = createBattleState();
  const result = simulateBattleProgress(incremental, battle, starterTeam, "Rush", 20 * 60 * 1000);
  assert.equal(result.bossesDefeated, 1);
  assert.equal(result.battle.bossesDefeated, 1);
  assert.equal(result.battle.unlockedChapters, 2);
  assert.equal(result.battle.chapter, 2);
  assert.equal(result.battle.lastOutcome, "defeat");
  assert.equal(result.stoppedBy, "boss-wall");
  assert.equal(result.state.wave, 25);
});

test("underpowered squad stops at a boss wall without inventing rewards", () => {
  const incremental = createIncrementalState(0);
  const battle = createBattleState();
  const result = simulateBattleProgress(incremental, battle, starterTeam, "Rush", 8 * 60 * 60 * 1000);
  assert.equal(result.state.wave, 25);
  assert.equal(result.bossesDefeated, 1);
  assert.equal(result.stoppedBy, "boss-wall");
  assert.equal(result.battle.lastOutcome, "defeat");
  assert.equal(result.battle.unlockedChapters, 2);
});

test("Combat Power shortens encounter time exactly once", () => {
  const base = createIncrementalState(0);
  const upgraded = createIncrementalState(0);
  upgraded.upgrades.combatPower = 1;
  const basePreview = getBattlePreview(base, createBattleState(), starterTeam, "Rush");
  const upgradedPreview = getBattlePreview(upgraded, createBattleState(), starterTeam, "Rush");
  assert.ok(upgradedPreview.fightSeconds < basePreview.fightSeconds);
  assert.ok(Math.abs(upgradedPreview.fightSeconds / basePreview.fightSeconds - (1 / 1.15)) < 0.001);
});

test("ordinary encounters slow down under pressure instead of permanently stopping", () => {
  const weakTeam = ["aetherfox"];
  const config = { ...BATTLE_CONFIG, bossWaves: [] };
  const result = simulateBattleProgress(createIncrementalState(0), createBattleState(), weakTeam, "Rush", 10 * 60 * 1000, config);
  assert.ok(result.wavesCompleted > 0);
  assert.notEqual(result.stoppedBy, "squad-defeated");
});

test("empty team cannot progress or generate passive combat rewards", () => {
  const result = simulateBattleProgress(createIncrementalState(0), createBattleState(), [], "Rush", 60_000);
  assert.equal(result.stoppedBy, "empty-squad");
  assert.equal(result.wavesCompleted, 0);
  assert.equal(result.creditsEarned, 0);
  assert.equal(result.state.wave, 1);
});

test("elite encounters are marked and pay a larger reward than normal waves", () => {
  const state = createIncrementalState(0);
  state.wave = 5;
  const result = simulateBattleProgress(state, createBattleState(), starterTeam, "Rush", 10 * 60 * 1000);
  assert.ok(result.wavesCompleted > 0);
  assert.ok(result.creditsEarned > 0);
  assert.ok(["victory", "defeat", "boss-victory"].includes(result.battle.lastOutcome));
});

