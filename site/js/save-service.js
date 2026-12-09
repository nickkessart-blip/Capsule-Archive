import {initialSave,packs,species} from "./game-data.js";
import {createBattleState,isValidBattleState} from "./battle-core.js";
import {createCollection,addCreatureToCollection,isValidCollection} from "./collection-core.js";
import {createIncrementalState,isValidIncrementalState} from "./incremental-core.js";
const SPECIES_IDS=new Set(species.map((x)=>x.id)),STYLES=new Set(["Rush","Guard","Control","Combo"]),SAVE_VERSION=3;
function validProfile(v){return Number.isFinite(v.gems)&&v.gems>=0&&Number.isInteger(v.level)&&v.level>=1&&Number.isFinite(v.xp)&&v.xp>=0&&v.xp<100&&STYLES.has(v.style)&&Number.isFinite(v.lastSeen)&&v.lastSeen>=0}
function validLegacy(v){
 if(!validProfile(v)||!v.owned||typeof v.owned!=="object"||Array.isArray(v.owned)||!Array.isArray(v.team)||v.team.length!==3)return false;
 for(const [id,n] of Object.entries(v.owned))if(!SPECIES_IDS.has(id)||!Number.isInteger(n)||n<1)return false;
 const team=v.team.filter(Boolean);if(new Set(team).size!==team.length||team.some((id)=>!SPECIES_IDS.has(id)||!v.owned[id]))return false;
 if(!v.fragments||typeof v.fragments!=="object"||Array.isArray(v.fragments))return false;
 for(const [id,n] of Object.entries(v.fragments))if(!SPECIES_IDS.has(id)||!Number.isInteger(n)||n<0)return false;
 if(v.pending!==null&&(!v.pending||!SPECIES_IDS.has(v.pending.id)||!Object.hasOwn(packs,v.pending.kind)||typeof v.pending.duplicate!=="boolean"||(v.pending.seed!==undefined&&(!Number.isInteger(v.pending.seed)||v.pending.seed<0||v.pending.seed>0xffffffff))))return false;
 return true;
}
function validV2(v){return v?.version===2&&validLegacy(v)&&isValidBattleState(v.battle)&&isValidIncrementalState(v.incremental)&&v.lastSeen===v.incremental.lastSeenAt}
function inferBattleState(i){const w=i?.wave||1,b=w>45?3:w>25?2:w>10?1:0,c=b+1;return {...createBattleState(),chapter:c,unlockedChapters:c,bossesDefeated:b,enemiesDefeated:i?.wavesCompleted||0}}
function migrateV1(v,now){
 if(v.version!==1||!validLegacy(v)||!Number.isFinite(v.coins)||v.coins<0)return null;
 const n={...structuredClone(v),version:2,battle:createBattleState(),incremental:createIncrementalState(Math.max(0,Math.min(now,v.lastSeen)))};
 delete n.coins;n.incremental.credits=v.coins;n.incremental.lastSeenAt=v.lastSeen;n.lastSeen=v.lastSeen;return n;
}
function migrateV2(v){
 if(!validV2(v))return null;
 const collection=createCollection([],{acquiredAt:v.lastSeen,acquisitionSource:"legacy-migration"}),bySpecies=new Map();
 for(const d of species){
  const count=v.owned[d.id]||0,fragments=v.fragments[d.id]||0;
  if(count>0){
   const instance=addCreatureToCollection(collection,d.id,{acquiredAt:v.lastSeen,acquisitionSource:"legacy-migration"}).instance;
   const repeats=Math.max(0,count-1);instance.fragments+=fragments+repeats*5;instance.duplicatesAbsorbed=repeats;bySpecies.set(d.id,instance.instanceId);
  }else if(fragments>0)collection.orphanFragments[d.id]=fragments;
 }
 const squad=v.team.map((id)=>id?(bySpecies.get(id)||null):null);
 const {owned:_o,team:_t,fragments:_f,...profile}=structuredClone(v);
 return {...profile,version:SAVE_VERSION,collection,squad};
}
export function createInitialSave(now=Date.now()){
 const legacy=structuredClone(initialSave);legacy.lastSeen=now;
 const save=migrateSave(legacy,now);if(!save)throw new Error("Unable to create a valid initial save");
 save.incremental.lastSeenAt=now;save.lastSeen=now;return save;
}
export function isValidSave(v){
 if(!v||typeof v!=="object"||Array.isArray(v)||v.version!==SAVE_VERSION||!validProfile(v))return false;
 if(!isValidBattleState(v.battle)||!isValidIncrementalState(v.incremental)||!isValidCollection(v.collection)||!Array.isArray(v.squad)||v.squad.length!==3)return false;
 const squad=v.squad.filter(Boolean),ids=new Set(v.collection.instances.map((x)=>x.instanceId));
 if(new Set(squad).size!==squad.length||squad.some((id)=>!ids.has(id)))return false;
 if(v.pending!==null&&(!v.pending||!SPECIES_IDS.has(v.pending.id)||!Object.hasOwn(packs,v.pending.kind)||typeof v.pending.duplicate!=="boolean"||(v.pending.seed!==undefined&&(!Number.isInteger(v.pending.seed)||v.pending.seed<0||v.pending.seed>0xffffffff))))return false;
 return v.lastSeen===v.incremental.lastSeenAt;
}
export function migrateSave(v,now=Date.now()){
 if(!v||typeof v!=="object"||Array.isArray(v))return null;
 if(v.version===SAVE_VERSION)return isValidSave(v)?structuredClone(v):null;
 let v2;
 if(v.version===1)v2=migrateV1(v,now);
 else if(v.version===2){v2=structuredClone(v);if(!v2.battle&&isValidIncrementalState(v2.incremental))v2.battle=inferBattleState(v2.incremental);if(!validV2(v2))return null}
 else return null;
 return v2?migrateV2(v2):null;
}
