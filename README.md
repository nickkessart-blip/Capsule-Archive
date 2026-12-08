# CAPSULE ARCHIVE

**Status:** legacy browser prototype 0.1.1 is published; the project direction has been re-founded around two equal design foundations. The next production target is a small, playable hub-to-defense vertical slice.  
**Working title:** Capsule Archive. **Date:** 2026-12-09.

## Product identity
An original, lightweight 2D browser creature-collection strategy RPG with incremental progression and real-time wave defense. The player explores a compact world hub, collects transforming creature figures, forms a three-creature squad, opens boosters, defends an Archive Beacon from enemy waves, improves the roster, and unlocks new chapters.

This is **not** a passive idle collector with a decorative battle button. Combat, the hub, the collection, and pack progression must feed one another.

## Two equal design foundations

### Bakugan Dimensions — world and RPG structure
Use as the reference for player identity and avatar, a navigable hub/world, distinct locations and functional stations, permanent creature collection, a prepared three-creature roster, fighting styles, creature statistics/skills, and progression after battles. Translate the useful structure into a compact original 2D single-player game; do not reproduce the MMO.

### Booster Pack Heroes — core game and progression loop
Use as the reference for packs with different hero/spell pools, opening packs as an active decision, defending a central structure against escalating waves, earning progression currency, upgrading heroes and abilities, and defeating chapter bosses to unlock new packs and challenges. Our version uses original transforming figures, original tactical protocols, an Archive Beacon, and an original world.

## Core loop
Explore the hub → choose a frontier chapter and three-creature squad → enter a defense arena → hold the Archive Beacon against waves → spend battle credits on chapter-specific boosters between waves → reveal a creature or tactical protocol → earn Mastery and upgrade the roster → defeat the chapter boss → unlock a new region and pack pool → return to the hub.

New creature discoveries are recorded permanently. Duplicates have a useful progression conversion. A defeated run still keeps discoveries and a portion of earned progress.

## Mandatory reading order
1. `AGENTS.md` — AI-agent rules.
2. `MASTER_PROMPT_RU.md` — production prompt.
3. `docs/GAME_BIBLE.md` — canonical product definition.
4. `docs/DIMENSIONS_FOUNDATION.md` — world, avatar, collection and squad adaptation.
5. `docs/BOOSTER_PACK_HEROES_FOUNDATION.md` — pack, wave-defense and boss-progression adaptation.
6. `docs/CORE_LOOP.md`, `docs/COLLECTION_AND_PACKS.md`, `docs/DEFENSE_BATTLE_SPEC.md` — playable systems.
7. `docs/MVP_SCOPE.md`, `docs/ROADMAP.md` — production scope and milestones.
8. `docs/TECHNICAL_ARCHITECTURE.md` — runtime and domain boundaries.
9. `docs/DECISIONS.md`, `docs/OPEN_QUESTIONS.md` — accepted decisions and remaining validation.
10. `docs/ART_BIBLE.md`, `docs/VISUAL_REFERENCE_GUIDE.md`, `docs/ASSET_CATALOG.md` — art and asset rules.
11. `docs/AI_HANDOFF.md`, `research/REFERENCE_CATALOG.md` — current state and source index.

## Current implementation
The deployed 0.1.1 prototype is a **legacy interaction test**, not the intended game:
- static HTML/CSS/JavaScript screens;
- a six-species placeholder collection;
- Field and Relic pack buttons;
- a CSS capsule reveal;
- a three-slot squad;
- a timed expedition report that only checks total squad power;
- LocalStorage, JSON export/import, and an eight-hour offline coin cap;
- pure domain functions and ten Node unit tests.

Useful foundations may be retained: save/export code, collection records, pack data, reveal choreography and deterministic tests. The tab-based interface and power-check expedition are not the target experience and must be replaced rather than polished into the final game.

**Legacy preview:** https://nickkessart-blip.github.io/Capsule-Archive/

## Repository and publication
GitHub API reports this repository as **public** as of 2026-12-09. The Pages preview is also public. This task did not change repository visibility. Do not describe the source repository as private unless a fresh GitHub check confirms that it has changed.

## Technical direction
Web-first, offline-capable, static hosting. Keep rules and progression in plain JavaScript modules; use a lightweight 2D scene runtime for the navigable hub and defense battlefield, with DOM/CSS for menus and collection details where suitable. Compare the available Phaser paths before choosing a runtime version. No CDN, backend, multiplayer, real-time 3D, or heavy effects in the MVP.

The full target is 15 original creatures across two starter series, but do not mass-produce content until the new hub → pack → defense → boss loop is fun and technically stable.

## Research files
The `research/` directory contains the project research PDF/DOCX files and the reference catalog. Treat research as analysis only, not permission to reuse copyrighted assets or designs.
