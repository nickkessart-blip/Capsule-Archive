import {packs,rarities,species} from "./game-data.js";
import {addCreatureToCollection,getPrimaryInstanceForSpecies,getSquadSpeciesIds} from "./collection-core.js";
import {simulateBattleProgress} from "./battle-core.js";
import {createInitialSave,isValidSave,migrateSave} from "./save-service.js";
const STYLE_MULTIPLIERS={Rush:1.12,Guard:1.05,Control:1.08,Combo:1.1},RARITY_POWER={Common:18,Uncommon:22,Rare:25,Epic:30,Legendary:36};
const SPECIES_IDS=new Set(species.map((x)=>x.id));
export {createInitialSave,isValidSave,migrateSave};
function addCredits(save,n){save.incremental.credits+=n}
function teamSpecies(save){return getSquadSpeciesIds(save.collection,save.squad)}
export function rollPack(kind,random=Math.random){
 const p=packs[kind];if(!p)throw new RangeError("Unknown pack type: "+kind);
 const roll=Math.min(.999999999,Math.max(0,random()))*100;let remaining=roll,rarity=rarities.at(-1);
 for(let i=0;i<p.odds.length;i++){remaining-=p.odds[i];if(remaining<0){rarity=rarities[i];break}}
 const pool=species.filter((x)=>x.rarity===rarity);if(!pool.length)throw new Error("No species configured for rarity: "+rarity);
 const index=Math.min(pool.length-1,Math.floor(Math.max(0,random())*pool.length));return {id:pool[index].id,rarity,kind};
}

export function createPackSeed(random=Math.random){
 const sample=Number(random());
 if(!Number.isFinite(sample))throw new TypeError("Pack seed source must return a finite number");
 return Math.floor(Math.min(1-Number.EPSILON,Math.max(0,sample))*0x100000000)>>>0;
}
export function createSeededRandom(seed){
 if(!Number.isInteger(seed)||seed<0||seed>0xffffffff)throw new RangeError("Pack seed must be an unsigned 32-bit integer");
 let state=seed>>>0;
 if(state===0)state=0x6d2b79f5;
 return ()=>{
  state=(state+0x6d2b79f5)>>>0;
  let value=state;
  value=Math.imul(value^(value>>>15),value|1);
  value^=value+Math.imul(value^(value>>>7),value|61);
  return ((value^(value>>>14))>>>0)/0x100000000;
 };
}
export function startPackOpening(save,kind,seed=createPackSeed()){
 const pack=packs[kind];
 if(!pack)throw new RangeError("Unknown pack type: "+kind);
 if(save.pending)return {started:false,reason:"pending-reveal"};
 if(!Number.isInteger(seed)||seed<0||seed>0xffffffff)throw new RangeError("Pack seed must be an unsigned 32-bit integer");
 if(save.incremental.credits<pack.cost)return {started:false,reason:"insufficient-credits",cost:pack.cost};
 const result=rollPack(kind,createSeededRandom(seed));
 const duplicate=Boolean(getPrimaryInstanceForSpecies(save.collection,result.id));
 save.incremental.credits-=pack.cost;
 save.pending={id:result.id,kind,duplicate,seed};
 return {started:true,...result,duplicate,seed,cost:pack.cost};
}

export function getTeamPower(save){const base=teamSpecies(save).reduce((n,id)=>n+(id?(RARITY_POWER[species.find((x)=>x.id===id)?.rarity]||0):0),0);return Math.round(base*(STYLE_MULTIPLIERS[save.style]||1))}
export function claimPendingReward(save){
 const p=save.pending;if(!p||!SPECIES_IDS.has(p.id))return {claimed:false,reason:"no-pending"};
 const result=addCreatureToCollection(save.collection,p.id,{acquiredAt:save.incremental.lastSeenAt,acquisitionSource:"pack"});save.pending=null;
 if(result.duplicate){addCredits(save,45);return {claimed:true,duplicate:true,id:p.id,instanceId:result.instance.instanceId,fragments:result.fragmentsAdded||5,credits:45}}
 const slot=save.squad.findIndex((id)=>!id);if(slot>=0)save.squad[slot]=result.instance.instanceId;
 return {claimed:true,duplicate:false,id:p.id,instanceId:result.instance.instanceId,addedToTeam:slot>=0};
}
export function applyOfflineRewards(save,now=Date.now()){
 const previous=save.incremental.lastSeenAt,raw=Math.max(0,now-previous),elapsed=Math.min(8*60*60*1000,raw);
 const result=simulateBattleProgress(save.incremental,save.battle,teamSpecies(save),save.style,elapsed);
 result.state.lastSeenAt=Math.max(previous,now);save.incremental=result.state;save.battle=result.battle;save.lastSeen=result.state.lastSeenAt;
 return {elapsedMs:elapsed,hours:Math.floor(elapsed/3600000),credits:result.creditsEarned,mastery:result.masteryEarned,waves:result.wavesCompleted,bosses:result.bossesDefeated,stoppedBy:result.stoppedBy,capped:raw>8*60*60*1000,clockMovedBackwards:now<previous,battle:result.battle};
}
export function advanceActiveProgress(save,elapsedMs){const result=simulateBattleProgress(save.incremental,save.battle,teamSpecies(save),save.style,elapsedMs);save.incremental=result.state;save.battle=result.battle;return result}
export function simulateExpedition(save,random=Math.random){
 const power=getTeamPower(save),won=power>=55,credits=won?Math.floor(250+Math.max(0,Math.min(.999999,random()))*171):90,xp=won?14:6;
 addCredits(save,credits);save.xp+=xp;while(save.xp>=100){save.xp-=100;save.level++}
 return {won,power,credits,xp,level:save.level};
}
