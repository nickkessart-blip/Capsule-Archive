import test from "node:test";
import assert from "node:assert/strict";
import {createInitialSave} from "../site/js/game-core.js";
import {
  ARENA_ENCOUNTERS, claimArenaReward, createArenaEncounter, startArenaEncounter,
  isArenaSessionCompatible, stepArenaEncounter, useArenaAbility, useArenaCommand
} from "../site/js/arena-core.js";

function readyEncounter() {
  const save = createInitialSave(1000);
  return { save, arena: createArenaEncounter(save.collection, save.squad) };
}

test("Arena resolves the real squad instance IDs into the shared creature definitions", () => {
  const {save,arena}=readyEncounter();
  assert.equal(arena.status,"ready");
  assert.deepEqual(arena.team.map(x=>x.instanceId),save.squad);
  assert.deepEqual(arena.team.map(x=>x.speciesId),["aetherfox","mossling","basaltide"]);
  assert.ok(arena.team.every(x=>x.maxHp>0&&x.attack>0));
  assert.equal(arena.enemy.name,ARENA_ENCOUNTERS.training.name);
});

test("Arena refuses to start without a valid battle squad", () => {
  const save=createInitialSave();
  const arena=createArenaEncounter(save.collection,[null,null,null]);
  assert.equal(arena.status,"empty-squad");
  assert.equal(startArenaEncounter(arena),false);
});

test("semi-automatic encounter advances attacks and the enemy responds", () => {
  const {arena}=readyEncounter();
  assert.equal(startArenaEncounter(arena),true);
  const initialEnemyHp=arena.enemy.hp;
  stepArenaEncounter(arena,1);
  stepArenaEncounter(arena,1);
  stepArenaEncounter(arena,0.5);
  assert.ok(arena.enemy.hp<initialEnemyHp);
  assert.ok(arena.team.some(x=>x.hp<x.maxHp));
  assert.ok(arena.elapsedSeconds>0);
});

test("focus and guard commands change the fight and enforce cooldowns", () => {
  const {arena}=readyEncounter();
  startArenaEncounter(arena);
  assert.equal(useArenaCommand(arena,"focus").used,true);
  assert.equal(arena.commands.focus.duration,4);
  assert.equal(useArenaCommand(arena,"focus").reason,"cooldown");
  assert.equal(useArenaCommand(arena,"guard").used,true);
  assert.equal(arena.commands.guard.duration,3.5);
});

test("locked active ability cannot be fired before its specimen rank unlocks it", () => {
  const {arena}=readyEncounter();
  startArenaEncounter(arena);
  const fighter=arena.team.find(x=>x.speciesId==="aetherfox");
  assert.equal(useArenaAbility(arena,fighter.instanceId,"aetherfox-active").reason,"locked");
});

test("rank-unlocked support and guardian abilities use role-specific effects", () => {
  const {save,arena}=readyEncounter();
  const mossling=save.collection.instances.find(x=>x.speciesId==="mossling");
  mossling.rank=1;mossling.unlockedAbilityIds.push("mossling-active");
  const basaltide=save.collection.instances.find(x=>x.speciesId==="basaltide");
  basaltide.rank=1;basaltide.unlockedAbilityIds.push("basaltide-active");
  const session=createArenaEncounter(save.collection,save.squad);
  startArenaEncounter(session);
  session.team.find(x=>x.speciesId==="aetherfox").hp-=20;
  const support=useArenaAbility(session,"specimen-0002","mossling-active");
  assert.equal(support.used,true);
  assert.ok(session.team.find(x=>x.speciesId==="aetherfox").hp>70);
  const guard=useArenaAbility(session,"specimen-0003","basaltide-active");
  assert.equal(guard.used,true);
  assert.ok(session.shield>0);
});

test("team styles modify Arena damage and defensive pressure", () => {
  const save=createInitialSave();
  const rush=createArenaEncounter(save.collection,save.squad,"training","Rush");
  const guard=createArenaEncounter(save.collection,save.squad,"training","Guard");
  const combo=createArenaEncounter(save.collection,save.squad,"training","Combo");
  assert.ok(guard.enemy.attack<rush.enemy.attack);
  assert.ok(guard.team[0].attack<rush.team[0].attack);
  assert.ok(combo.team[0].attack>rush.team[0].attack);
  assert.equal(guard.style,"Guard");
});
test("victory grants Arena rewards once and cannot be claimed twice", () => {
  const {save,arena}=readyEncounter();
  startArenaEncounter(arena);
  arena.enemy.hp=1;
  stepArenaEncounter(arena,1);
  assert.equal(arena.status,"victory");
  const credits=save.incremental.credits,mastery=save.incremental.mastery;
  assert.equal(claimArenaReward(save,arena).claimed,true);
  assert.equal(save.incremental.credits,credits+75);
  assert.equal(save.incremental.mastery,mastery+8);
  assert.equal(claimArenaReward(save,arena).reason,"already-claimed");
});


test("Arena session can be restored only for the exact saved squad and valid encounter state", () => {
  const {save,arena}=readyEncounter();
  assert.equal(isArenaSessionCompatible(JSON.parse(JSON.stringify(arena)),save.collection,save.squad),true);
  assert.equal(isArenaSessionCompatible(arena,save.collection,["specimen-0003","specimen-0002","specimen-0001"]),false);
  const corrupted={...arena,enemy:{...arena.enemy,hp:arena.enemy.maxHp+1}};
  assert.equal(isArenaSessionCompatible(corrupted,save.collection,save.squad),false);
  assert.equal(isArenaSessionCompatible(null,save.collection,save.squad),false);
});

test("combatants expose short visual action pulses",()=>{const {arena}=readyEncounter();startArenaEncounter(arena);stepArenaEncounter(arena,0.5);assert.ok(arena.team.some(x=>x.attackPulse>0));stepArenaEncounter(arena,1);stepArenaEncounter(arena,1);assert.ok(arena.enemy.attackPulse>0||arena.team.some(x=>x.hitPulse>0));});
