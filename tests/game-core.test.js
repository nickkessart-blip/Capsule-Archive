import test from "node:test";
import assert from "node:assert/strict";
import {initialSave} from "../site/js/game-data.js";
import {getCreatureInstance,getPrimaryInstanceForSpecies} from "../site/js/collection-core.js";
import {advanceActiveProgress,applyOfflineRewards,claimPendingReward,createInitialSave,createPackSeed,createSeededRandom,getTeamPower,isValidSave,migrateSave,rollPack,simulateExpedition,startPackOpening} from "../site/js/game-core.js";
function makeLegacyV2(s,{includeBattle=true}={}){const owned={},fragments={};for(const x of s.collection.instances){owned[x.speciesId]=1;if(x.fragments)fragments[x.speciesId]=x.fragments}const v={version:2,gems:s.gems,level:s.level,xp:s.xp,owned,fragments,team:s.squad.map(id=>getCreatureInstance(s.collection,id)?.speciesId||null),style:s.style,lastSeen:s.lastSeen,pending:s.pending,incremental:structuredClone(s.incremental)};if(includeBattle)v.battle=structuredClone(s.battle);return v}
test("new profile uses schema v3, specimen instances and one wallet",()=>{const a=createInitialSave(1000),b=createInitialSave(1000);assert.equal(isValidSave(a),true);assert.equal(a.version,3);assert.equal(a.incremental.credits,1400);assert.equal(a.owned,undefined);assert.equal(a.team,undefined);assert.equal(a.collection.instances.length,3);assert.equal(a.squad.length,3);a.collection.instances[0].level=9;assert.equal(b.collection.instances[0].level,1);assert.equal(initialSave.owned.aetherfox,1)});
test("v1 migration preserves profile, squad, fragments, pending pack and credits",()=>{const v=structuredClone(initialSave);v.coins=987;v.fragments={aetherfox:12};v.pending={id:"emberhorn",kind:"field",duplicate:false};const m=migrateSave(v,2000);assert.ok(m);assert.equal(m.version,3);assert.equal(m.incremental.credits,987);assert.equal(m.incremental.mastery,0);assert.deepEqual(m.squad.map(id=>getCreatureInstance(m.collection,id)?.speciesId||null),v.team);assert.equal(getPrimaryInstanceForSpecies(m.collection,"aetherfox").fragments,12);assert.deepEqual(m.pending,v.pending);assert.equal(isValidSave(m),true)});
test("older v2 save infers missing battle state and migrates to specimen IDs",()=>{const s=createInitialSave(1000);s.incremental.credits=777;s.incremental.wave=30;s.incremental.wavesCompleted=29;const m=migrateSave(makeLegacyV2(s,{includeBattle:false}),2000);assert.ok(m);assert.equal(m.version,3);assert.equal(m.incremental.credits,777);assert.equal(m.battle.chapter,3);assert.equal(m.squad.length,3)});
test("save validation rejects duplicate squad IDs, unknown instances and invalid incremental state",()=>{const s=createInitialSave();s.squad[1]=s.squad[0];assert.equal(isValidSave(s),false);s.squad=s.collection.instances.map(x=>x.instanceId);s.squad[2]="specimen-9999";assert.equal(isValidSave(s),false);s.squad[2]=s.collection.instances[2].instanceId;s.pending={id:"aetherfox",kind:"field",duplicate:true,seed:-1};assert.equal(isValidSave(s),false);s.pending=null;s.incremental.wave=0;assert.equal(isValidSave(s),false)});
test("pack rolls are deterministic at rarity boundaries and reject unknown pools",()=>{const r=[0,0];assert.deepEqual(rollPack("field",()=>r.shift()??0),{id:"mossling",rarity:"Common",kind:"field"});assert.equal(rollPack("relic",(()=>{const a=[.999,0];return()=>a.shift()??0})()).rarity,"Legendary");assert.throws(()=>rollPack("secret"),RangeError)});
test("seeded pack results replay exactly from the saved seed",()=>{
 const a=createSeededRandom(42),b=createSeededRandom(42);
 assert.deepEqual(Array.from({length:8},()=>a()),Array.from({length:8},()=>b()));
 assert.deepEqual(rollPack("field",createSeededRandom(9876)),rollPack("field",createSeededRandom(9876)));
});
test("pack seed generation clamps random samples into an unsigned 32-bit value",()=>{
 assert.equal(createPackSeed(()=>0),0);
 assert.equal(createPackSeed(()=>0.5),2147483648);
 assert.equal(createPackSeed(()=>1),4294967295);
 assert.throws(()=>createPackSeed(()=>Number.NaN),TypeError);
});
test("starting a pack spends Credits once and persists the exact pull before reveal",()=>{
 const save=createInitialSave(1000),before=save.incremental.credits;
 const opened=startPackOpening(save,"field",123456);
 assert.equal(opened.started,true);assert.equal(opened.seed,123456);assert.equal(opened.cost,250);
 assert.equal(save.incremental.credits,before-250);assert.equal(save.pending.seed,123456);
 assert.equal(save.pending.id,rollPack("field",createSeededRandom(123456)).id);
 assert.equal(save.pending.duplicate,!!getPrimaryInstanceForSpecies(save.collection,save.pending.id));
 const restored=JSON.parse(JSON.stringify(save));
 assert.equal(isValidSave(restored),true);assert.deepEqual(restored.pending,save.pending);
 const blocked=startPackOpening(restored,"relic",654321);
 assert.deepEqual(blocked,{started:false,reason:"pending-reveal"});
 assert.equal(restored.incremental.credits,before-250);
 const claimed=claimPendingReward(restored);
 assert.equal(claimed.claimed,true);assert.equal(restored.pending,null);
});
test("pack opening refuses insufficient Credits and invalid seeds without mutating the save",()=>{
 const save=createInitialSave();save.incremental.credits=0;
 const before=JSON.stringify(save);
 assert.equal(startPackOpening(save,"field",77).reason,"insufficient-credits");
 assert.equal(JSON.stringify(save),before);
 assert.throws(()=>startPackOpening(save,"field",-1),RangeError);
 assert.throws(()=>startPackOpening(save,"unknown",1),RangeError);
});
test("duplicate claim feeds specimen fragments and Credits",()=>{const s=createInitialSave();s.pending={id:"aetherfox",kind:"field",duplicate:true};const r=claimPendingReward(s),x=getPrimaryInstanceForSpecies(s.collection,"aetherfox");assert.equal(r.duplicate,true);assert.equal(x.fragments,5);assert.equal(x.duplicatesAbsorbed,1);assert.equal(s.incremental.credits,1445);assert.equal(s.pending,null)});
test("new claim creates an instance and assigns first empty squad slot",()=>{const s=createInitialSave();s.squad[2]=null;s.pending={id:"emberhorn",kind:"field",duplicate:false};const r=claimPendingReward(s),x=getPrimaryInstanceForSpecies(s.collection,"emberhorn");assert.equal(r.duplicate,false);assert.ok(x);assert.equal(s.squad[2],x.instanceId);assert.equal(r.instanceId,x.instanceId)});
test("active and offline progress use the same specimen squad projection",()=>{const a=createInitialSave(1000),b=createInitialSave(1000);const ar=advanceActiveProgress(a,60000),br=applyOfflineRewards(b,61000);assert.equal(ar.wavesCompleted,br.waves);assert.ok(Math.abs(a.incremental.credits-b.incremental.credits)<1e-8);assert.ok(Math.abs(a.incremental.mastery-b.incremental.mastery)<1e-8)});
test("offline progress remains capped at eight hours and ignores clock rollback",()=>{const s=createInitialSave(1000000),r=applyOfflineRewards(s,s.lastSeen+20*3600000);assert.equal(r.elapsedMs,8*3600000);assert.equal(r.capped,true);const t=s.lastSeen,b=applyOfflineRewards(s,t-3600000);assert.equal(b.elapsedMs,0);assert.equal(b.clockMovedBackwards,true);assert.equal(s.lastSeen,t)});
test("legacy Expedition awards Credits and converts XP to levels",()=>{const s=createInitialSave();s.xp=94;const r=simulateExpedition(s,()=>.5);assert.equal(r.won,true);assert.equal(r.xp,14);assert.equal(s.level,2);assert.equal(s.xp,8);assert.equal(r.credits,335);assert.equal(s.incremental.credits,1735)});
test("team styles continue to affect shared specimen squad power",()=>{const s=createInitialSave(),p=getTeamPower(s);s.style="Guard";assert.ok(p>getTeamPower(s))});
