import {CREATURE_DEFINITIONS} from "./creature-data.js";
export const species=CREATURE_DEFINITIONS;
export const packs={field:{cost:250,odds:[42,28,20,8,2]},relic:{cost:600,odds:[15,20,32,23,10]}};
export const rarities=["Common","Uncommon","Rare","Epic","Legendary"];
// v1 fixture retained only for backwards-compatible local save migration.
export const initialSave={version:1,coins:1400,gems:120,level:1,xp:0,owned:{aetherfox:1,mossling:1,basaltide:1},fragments:{},team:["aetherfox","mossling","basaltide"],style:"Rush",lastSeen:Date.now(),pending:null};
