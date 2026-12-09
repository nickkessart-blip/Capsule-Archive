# CAPSULE ARCHIVE

**Status:** incremental-first prototype 0.4.0. Schema v2, automatic battle simulation, chapter boss gates and research upgrades are connected; balance and presentation remain in progress.  
**Working title:** Capsule Archive. **Date:** 2026-12-09.

## Product identity

An original browser incremental game about collecting transforming creature figures, opening boosters, building an auto-battler squad and compounding long-term growth. A compact archive hub gives the player identity and direct access to collection, packs, training and chapter progression.

**Incremental is the primary genre.** Combat runs automatically and produces resources. The player's main decisions are pack selection, squad optimization, upgrade order, chapter progression and automation. Offline progress uses the same simulation within a bounded cap.

## Reference hierarchy

- **Booster Pack Heroes** — primary gameplay reference: incremental auto-battler progression, booster pools, escalating waves, Mastery upgrades and chapter-boss unlocks.
- **Bakugan Dimensions** — world/RPG reference: avatar identity, hub, creature collection, three-member squad, creature stats/roles and progression.
- All names, creatures, capsules, lore, UI, code, sounds and art in Capsule Archive remain original.

## Core loop

Automatic squad combat → Credits and wave milestones → boosters and upgrades → creature/protocol discoveries → improved squad and production → chapter boss → new chapter and pack pool → more automation. Returning from offline time produces a summary of the same simulated progress.

## Mandatory reading order
1. `AGENTS.md` and `MASTER_PROMPT_RU.md`.
2. `docs/GAME_BIBLE.md`.
3. `docs/INCREMENTAL_SYSTEMS.md` — genre contract and progression architecture.
4. `docs/BOOSTER_PACK_HEROES_FOUNDATION.md` and `docs/DIMENSIONS_FOUNDATION.md`.
5. `docs/CORE_LOOP.md`, `docs/COLLECTION_AND_PACKS.md`, `docs/DEFENSE_BATTLE_SPEC.md`, `docs/AUTO_BATTLE_SPEC.md`.
6. `docs/MVP_SCOPE.md`, `docs/ROADMAP.md`, `docs/TECHNICAL_ARCHITECTURE.md`.
7. `docs/DEVKIT_INTEGRATION.md`, `docs/DECISIONS.md`, `docs/OPEN_QUESTIONS.md`.
8. `docs/AI_HANDOFF.md`, art/asset documents and `research/REFERENCE_CATALOG.md`.

## Current implementation state

### Incremental runtime 0.4.0
- Schema v2 save creation and v1/earlier-v2 migration.
- Credits/Mastery progression with one authoritative wallet.
- Deterministic automatic squad combat with role stats, elites and boss gates.
- First boss unlocks chapter 2; second boss gate is at wave 25.
- Automatic battle dashboard replaces the manual expedition button.
- Three incremental research upgrades and eight-hour offline simulation.
- Deterministic balance lab: `npm run balance`.

### Still in development
- Balance tuning, enemy-specific art/animations, Combat Protocols, seeded packs and automation policies.
- Browser/mobile and low-end hardware QA have not yet been completed.

**Preview:** https://nickkessart-blip.github.io/Capsule-Archive/

## Repository and publication
GitHub API reports this repository as public as of 2026-12-09. The Pages preview is also public. Do not rely on old documentation that says otherwise; verify live repository state before making claims.

## Technical direction
Web-first, offline-capable, static hosting. Plain JavaScript domain simulation owns all progression; Phaser/Canvas only visualizes hub and battle when justified. DOM/CSS handles archive, boosters, upgrades, settings and results. No CDN, backend, multiplayer, runtime 3D or heavy effects in MVP.

## Current status

Version 0.4.0 connects schema v2 saves, automatic team combat, elite/boss gates, the battle dashboard and three incremental research controls. Economy values are prototypes; browser/mobile QA and Combat Protocol packs remain outstanding.
