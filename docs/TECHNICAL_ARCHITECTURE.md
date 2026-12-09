# TECHNICAL ARCHITECTURE — Capsule Archive

## Platform
Static HTML/CSS/JavaScript ES modules, GitHub Pages compatible. No backend/runtime CDN in MVP.

## Domain boundaries
- Creature catalog: site/js/creature-data.js defines each species once: identity, rarity, role, base stats, abilities, transformation metadata and atlas coordinates.
- Collection domain: site/js/collection-core.js owns CreatureInstance, stable specimen IDs, duplicate feeding, rank unlocks, squad-to-species projection and collection validation.
- Arena: active encounter state, tactical commands/cooldowns and rewards; to be prototyped.
- Expedition: deterministic wave simulation, bosses, Credits/Mastery, offline progress and automation.
- Meta progression: boosters, research, upgrades, chapters, saves.
- Renderer/UI: displays state and sends commands; never owns reward math or species stats.

## Shared model rules
- Save schema v3 stores collection.instances and squad instance IDs.
- A specimen is resolved to its speciesId through collection-core before passing a team to the current Expedition simulator.
- Both future modes must use the same CreatureDefinition/CreatureInstance; only mode-specific encounter rules may differ.
- Existing MVP uses one bonded instance per species. Duplicates feed that instance 5 fragments; rank 1 costs 10, rank 2 costs 25.
- Passive ability metadata is available at rank 0; active at rank 1; ultimate at rank 2. Metadata is not the same as implemented ability execution.

## Save integrity
save-service.js migrates schema v1 and v2 into v3 and preserves incremental/battle state, squad membership, pending pull state and fragments. Legacy duplicate quantity is converted to 5 fragments per additional copy. Unowned legacy fragments are retained in collection.orphanFragments and transferred if that species is discovered later. Unknown future versions are rejected without overwriting local data. Never silently reset a save after a failed migration.

## Current implementation 0.5.0
incremental-core.js: Credits/Mastery and upgrades. battle-core.js: aggregate Expedition simulator consuming canonical combat profiles. creature-data.js: single species catalog. collection-core.js: specimen model and squad adapter. save-service.js: schema v3 and v1/v2 migrations. game-core.js: seeded pack transaction/result claims, collection and active/offline Expedition. startPackOpening is the only UI entry point for charging a pack: it writes seed + result to pending before reveal. app.js/HTML/CSS: prototype UI with Archive specimen detail, fragment-funded rank-up and ability unlock states. balance-lab.js: deterministic cohorts. Tests cover battle/game/incremental/collection core.

## Performance
Weak PC and Android browser. Avoid full 3D, heavy shaders, large textures and unbounded particles. Prefer lightweight 2D and event-driven simulation. Benchmark before selecting renderer.

## Integrity
Active/offline Expedition share deterministic rules. Arena is not simulated offline. Rendering cannot change battle outcomes.
