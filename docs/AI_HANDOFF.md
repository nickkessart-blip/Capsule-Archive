# AI HANDOFF — Capsule Archive
**Repository:** nickkessart-blip/Capsule-Archive  
**Branch:** main  
**Last reviewed:** 2026-12-09  
**Runtime:** 0.4.1  
**Previous known HEAD:** 34b2ddb590f5e8c9d8f1d5dcbfa75d60cc690e09

## Read first
README → MASTER_PROMPT_RU → GAMEPLAY_VISION → GAME_BIBLE → BATTLE_MODES_SPEC → ROADMAP. Then inspect source/tests.

## Product direction
Bakugan Dimensions for creature collection, transformations, team-building and direct battles. Booster Pack Heroes for boosters, incremental economy, automatic waves, Mastery, upgrades, bosses, chapters, automation and offline progress.
Recommended: two modes, one game:
- Arena / Direct Battles — active tactical/direct battle; control model not yet selected.
- Expedition / Auto Defense — automated waves and offline progression.
Shared collection, CreatureDefinition/Instance, abilities, ranks, protocols and meta progression. Idle must not replace battles.

## Verified implementation 0.4.1
Credits/Mastery, three research purchases, deterministic aggregate auto-battle, elites/bosses at 10/25/45, schema v2 and v1/earlier-v2 migration, active/offline same simulator, 8h cap, automatic battle dashboard, balance lab. Recorded Actions run 48195196278 passed syntax, 31 tests and balance lab; predates this documentation update.

## Not implemented
Arena, integrated booster reveal/pulls, full specimen ranks/abilities, Combat Protocol inventory, shared dual-mode combat model, full offline summary, browser/mobile/low-end QA.

## Balance baseline
No-purchase starter squad: wave 11 at 5m, wave 22 at 15m, wave-25 boss wall by 30m. Offline 1/4/8h stop at wave 25. Combat-first and balanced reach wave 45 in 60m; economy-first remains at 25. Engine results, not playtests.

## Next tasks
1. Shared creature/specimen data model preserving schema v2 saves.
2. Design 3–5 distinctive creatures/abilities/transformation.
3. Seeded booster pool and reveal.
4. Prototype Arena controls and one encounter.
5. Connect shared creature data to Expedition.
6. Offline summary, browser/mobile smoke tests and low-end profiling.
7. Tune active/idle reward relationship.

## Commands
```bash
npm install
npm run verify
npm run balance
python -m http.server 8000 --directory site
```
Open http://localhost:8000, not file://.