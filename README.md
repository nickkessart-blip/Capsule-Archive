# CAPSULE ARCHIVE

**Status:** legacy browser prototype 0.1.1 remains deployed. The canonical design is now an incremental-first creature-collection game; a separate incremental progression core has been added and unit-tested.  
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
5. `docs/CORE_LOOP.md`, `docs/COLLECTION_AND_PACKS.md`, `docs/DEFENSE_BATTLE_SPEC.md`.
6. `docs/MVP_SCOPE.md`, `docs/ROADMAP.md`, `docs/TECHNICAL_ARCHITECTURE.md`.
7. `docs/DEVKIT_INTEGRATION.md`, `docs/DECISIONS.md`, `docs/OPEN_QUESTIONS.md`.
8. `docs/AI_HANDOFF.md`, art/asset documents and `research/REFERENCE_CATALOG.md`.

## Current implementation state

### Deployed legacy 0.1.1
- Static HTML/CSS/JavaScript tabbed screens.
- Six placeholder species, Field/Relic creature-only packs and a CSS capsule reveal.
- Three-member roster and a timed power-check expedition.
- LocalStorage, JSON export/import and a coin-only eight-hour offline bonus.
- Ten existing unit tests.

This is not yet the new incremental-first game. Its old expedition is not a real auto-battle simulation.

### New incremental foundation
- `site/js/incremental-core.js` — renderer-independent progression state, exponentially priced upgrades, wave-time progression, Credits/Mastery rates and bounded offline simulation.
- `tests/incremental-core.test.js` — eleven deterministic unit tests.
- This module is a tested foundation and is **not yet integrated** into the legacy UI/save schema. V1 → V2 migration remains required.

**Legacy preview:** https://nickkessart-blip.github.io/Capsule-Archive/

## Repository and publication
GitHub API reports this repository as public as of 2026-12-09. The Pages preview is also public. Do not rely on old documentation that says otherwise; verify live repository state before making claims.

## Technical direction
Web-first, offline-capable, static hosting. Plain JavaScript domain simulation owns all progression; Phaser/Canvas only visualizes hub and battle when justified. DOM/CSS handles archive, boosters, upgrades, settings and results. No CDN, backend, multiplayer, runtime 3D or heavy effects in MVP.

## Current status

The 0.3.0 foundation connects schema v2 saves to the incremental progression simulator. Existing v1 collections migrate forward; old coins become Credits. The live UI is still a partial prototype: automatic resource progression is active, while enemy/boss combat, upgrade controls and protocol packs remain in development.
