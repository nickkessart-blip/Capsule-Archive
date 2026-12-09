import test from "node:test";
import assert from "node:assert/strict";
import {addCreatureToCollection,createCollection,createCreatureInstance,getNextRankCost,getOwnedSpeciesIds,getSquadSpeciesIds,isValidCollection,rankUpCreature} from "../site/js/collection-core.js";
import {getCreatureDefinition} from "../site/js/creature-data.js";
test("starter collection creates stable specimens",()=>{const c=createCollection(["aetherfox","mossling","basaltide"],{acquiredAt:123});assert.equal(isValidCollection(c),true);assert.deepEqual(c.instances.map(x=>x.instanceId),["specimen-0001","specimen-0002","specimen-0003"]);assert.deepEqual(getOwnedSpeciesIds(c),["aetherfox","mossling","basaltide"]);assert.equal(c.instances[0].acquiredAt,123)});
test("unknown species and invalid instance IDs are rejected",()=>{assert.throws(()=>createCreatureInstance("unknown","specimen-0001"),RangeError);assert.throws(()=>createCreatureInstance("aetherfox",""),TypeError);const c=createCollection(["aetherfox"]);c.instances[0].speciesId="unknown";assert.equal(isValidCollection(c),false)});
test("duplicate feeds fragments into the bonded instance",()=>{const c=createCollection(["aetherfox"]),first=c.instances[0],r=addCreatureToCollection(c,"aetherfox");assert.equal(r.duplicate,true);assert.equal(r.instance.instanceId,first.instanceId);assert.equal(first.fragments,5);assert.equal(first.duplicatesAbsorbed,1);assert.equal(c.instances.length,1)});
test("new discovery creates instance and carries orphan fragments forward",()=>{const c=createCollection([]);c.orphanFragments.noctyra=7;const r=addCreatureToCollection(c,"noctyra",{acquiredAt:500,acquisitionSource:"pack"});assert.equal(r.duplicate,false);assert.equal(r.instance.fragments,7);assert.equal(r.instance.acquisitionSource,"pack");assert.equal(Object.hasOwn(c.orphanFragments,"noctyra"),false);assert.equal(c.nextInstanceNumber,2)});
test("rank-up spends fragments and unlocks active ability metadata",()=>{const c=createCollection(["mossling"]),x=c.instances[0];x.fragments=10;assert.equal(getNextRankCost(x),10);const r=rankUpCreature(c,x.instanceId),d=getCreatureDefinition("mossling");assert.equal(r.rankedUp,true);assert.equal(x.rank,1);assert.equal(x.fragments,0);assert.ok(x.unlockedAbilityIds.includes(d.abilities.find(a=>a.kind==="active").id));assert.equal(isValidCollection(c),true)});
test("rank two unlocks the ultimate ability after spending the second fragment cost",()=>{
 const c=createCollection(["mossling"]),x=c.instances[0];x.fragments=35;
 const first=rankUpCreature(c,x.instanceId),second=rankUpCreature(c,x.instanceId);
 const d=getCreatureDefinition("mossling"),ultimate=d.abilities.find(a=>a.kind==="ultimate");
 assert.equal(first.cost,10);assert.equal(second.cost,25);assert.equal(x.rank,2);assert.equal(x.fragments,0);
 assert.ok(x.unlockedAbilityIds.includes(ultimate.id));assert.equal(isValidCollection(c),true);
});
test("rank-up rejects insufficient fragments and enforces rank ceiling",()=>{const c=createCollection(["basaltide"]),x=c.instances[0];assert.equal(rankUpCreature(c,x.instanceId).reason,"insufficient-fragments");x.rank=2;x.unlockedAbilityIds=getCreatureDefinition("basaltide").abilities.map(a=>a.id);assert.equal(getNextRankCost(x),null);assert.equal(rankUpCreature(c,x.instanceId).reason,"max-rank")});
test("squad resolves stable instance IDs to shared species IDs",()=>{const c=createCollection(["aetherfox","mossling"]);assert.deepEqual(getSquadSpeciesIds(c,[c.instances[1].instanceId,null,c.instances[0].instanceId]),["mossling",null,"aetherfox"])});
