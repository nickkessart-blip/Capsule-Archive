# AUTO BATTLE SPEC — Expedition engine

Source: site/js/battle-core.js. Status: deterministic aggregate prototype 0.5.0.

## Implemented
Squad instance IDs resolve through collection-core to shared species IDs. Combat profiles are read from creature-data.js, not duplicated in the battle module. Aggregate squad stats; standard/elite/boss encounters; enemy HP +6.5% per wave, damage +3.5%; elite every fifth non-boss wave; boss gates 10/25/45; elite rewards ×1.35, boss ×2; Rush/Guard/Control/Combo styles; rewards after completed encounters; boss failure stops progression and preserves prior rewards; active/offline both call simulateBattleProgress; offline cap 8h.

Starter squad: Aetherfox (Scout), Mossling (Support), Basaltide (Guardian). Other existing concepts: Emberhorn, Noctyra, Solwyrm.

## Balance baseline
No-purchase starter squad: wave 11 at 5m, wave 22 at 15m, wave-25 boss wall by 30m. Offline 1/4/8h stop at wave 25. Combat-first and balanced reach wave 45 in 60m; economy-first remains at 25. Engine results, not playtests. Re-run after changing common creature stats.

## Limitations
No individual combatants, detailed event log, boss-specific presentation, ability execution, protocols or Arena. Browser/mobile/low-end QA not complete. Specimen rank does not yet affect Expedition stats.

## Boundary
This is the Expedition foundation. It is not the final battle system and is not the Arena implementation.
