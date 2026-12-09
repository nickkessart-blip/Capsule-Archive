import {getCreatureDefinition} from "./creature-data.js";
export const STARTER_SPECIES_IDS=Object.freeze(["aetherfox","mossling","basaltide"]);
export const DUPLICATE_FRAGMENT_REWARD=5;
export const RANK_FRAGMENT_COSTS=Object.freeze([10,25]);
const makeId=(n)=>"specimen-"+String(n).padStart(4,"0");

export function createCreatureInstance(speciesId,instanceId,acquiredAt=0,acquisitionSource="starter"){
 const d=getCreatureDefinition(speciesId);
 if(!d)throw new RangeError("Unknown creature species: "+speciesId);
 if(typeof instanceId!=="string"||!instanceId.trim())throw new TypeError("A creature instance needs a stable ID");
 if(!Number.isFinite(acquiredAt)||acquiredAt<0)throw new TypeError("Invalid acquisition timestamp");
 return {instanceId,speciesId,level:1,xp:0,rank:0,fragments:0,duplicatesAbsorbed:0,
  unlockedAbilityIds:d.abilities.filter((a)=>a.unlockRank===0).map((a)=>a.id),acquiredAt,acquisitionSource};
}
export function createCollection(speciesIds=STARTER_SPECIES_IDS,options={}){
 if(!Array.isArray(speciesIds))throw new TypeError("speciesIds must be an array");
 const c={instances:[],nextInstanceNumber:1,orphanFragments:{}};
 for(const id of [...new Set(speciesIds)]){
  c.instances.push(createCreatureInstance(id,makeId(c.nextInstanceNumber),options.acquiredAt??0,options.acquisitionSource??"starter"));
  c.nextInstanceNumber++;
 }
 return c;
}
export function getCreatureInstance(c,id){return c?.instances?.find((x)=>x.instanceId===id)||null}
export function getPrimaryInstanceForSpecies(c,id){return c?.instances?.find((x)=>x.speciesId===id)||null}
export function getOwnedSpeciesIds(c){return [...new Set((c?.instances||[]).map((x)=>x.speciesId))]}
export function getSquadSpeciesIds(c,squad){return Array.isArray(squad)?squad.map((id)=>getCreatureInstance(c,id)?.speciesId||null):[]}
/** MVP rule: one bonded specimen per species; repeats feed it fragments. */
export function addCreatureToCollection(c,id,options={}){
 if(!getCreatureDefinition(id))throw new RangeError("Unknown creature species: "+id);
 const existing=getPrimaryInstanceForSpecies(c,id);
 if(existing){existing.fragments+=DUPLICATE_FRAGMENT_REWARD;existing.duplicatesAbsorbed++;return {duplicate:true,instance:existing,fragmentsAdded:DUPLICATE_FRAGMENT_REWARD}}
 const instance=createCreatureInstance(id,makeId(c.nextInstanceNumber),options.acquiredAt??0,options.acquisitionSource??"pack");
 const carried=c.orphanFragments[id]||0;instance.fragments+=carried;delete c.orphanFragments[id];
 c.instances.push(instance);c.nextInstanceNumber++;
 return {duplicate:false,instance,fragmentsAdded:carried};
}
export function getNextRankCost(instance){return instance&&Number.isInteger(instance.rank)&&instance.rank>=0?(RANK_FRAGMENT_COSTS[instance.rank]??null):null}
export function rankUpCreature(c,id){
 const instance=getCreatureInstance(c,id);if(!instance)return {rankedUp:false,reason:"unknown-instance"};
 const cost=getNextRankCost(instance);if(cost===null)return {rankedUp:false,reason:"max-rank",instance};
 if(instance.fragments<cost)return {rankedUp:false,reason:"insufficient-fragments",cost,instance};
 instance.fragments-=cost;instance.rank++;
 instance.unlockedAbilityIds=getCreatureDefinition(instance.speciesId).abilities.filter((a)=>a.unlockRank<=instance.rank).map((a)=>a.id);
 return {rankedUp:true,cost,instance};
}
export function isValidCollection(c){
 if(!c||typeof c!=="object"||Array.isArray(c)||!Array.isArray(c.instances)||!Number.isInteger(c.nextInstanceNumber)||c.nextInstanceNumber<1)return false;
 if(!c.orphanFragments||typeof c.orphanFragments!=="object"||Array.isArray(c.orphanFragments))return false;
 const ids=new Set(),species=new Set();let highest=0;
 for(const x of c.instances){
  if(!x||typeof x!=="object"||Array.isArray(x)||typeof x.instanceId!=="string"||!x.instanceId.trim()||ids.has(x.instanceId))return false;
  const d=getCreatureDefinition(x.speciesId);if(!d||species.has(x.speciesId))return false;
  if(!Number.isInteger(x.level)||x.level<1||!Number.isInteger(x.xp)||x.xp<0||x.xp>=100)return false;
  if(!Number.isInteger(x.rank)||x.rank<0||x.rank>RANK_FRAGMENT_COSTS.length)return false;
  if(!Number.isInteger(x.fragments)||x.fragments<0||!Number.isInteger(x.duplicatesAbsorbed)||x.duplicatesAbsorbed<0)return false;
  if(!Number.isFinite(x.acquiredAt)||x.acquiredAt<0||typeof x.acquisitionSource!=="string"||!x.acquisitionSource||!Array.isArray(x.unlockedAbilityIds))return false;
  const unlocked=new Set();for(const id of x.unlockedAbilityIds){const a=d.abilities.find((v)=>v.id===id);if(!a||a.unlockRank>x.rank||unlocked.has(id))return false;unlocked.add(id)}
  const m=/^specimen-(\d+)$/.exec(x.instanceId);if(m)highest=Math.max(highest,Number(m[1]));
  ids.add(x.instanceId);species.add(x.speciesId);
 }
 for(const [id,n] of Object.entries(c.orphanFragments))if(!getCreatureDefinition(id)||species.has(id)||!Number.isInteger(n)||n<0)return false;
 return c.nextInstanceNumber>highest;
}
