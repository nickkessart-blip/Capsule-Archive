# TECHNICAL ARCHITECTURE — Capsule Archive

## Platform
Static HTML/CSS/JavaScript ES modules, GitHub Pages compatible. No backend/runtime CDN in MVP.

## Domain boundaries
- Creature catalog: site/js/creature-data.js defines each species once: identity, rarity, role, base stats, abilities, transformation metadata and atlas coordinates.
- Collection domain: site/js/collection-core.js owns CreatureInstance, stable specimen IDs, duplicate feeding, rank unlocks, squad-to-species projection and collection validation.
- Arena domain: site/js/arena-core.js owns encounter state, auto-attack timers, enemy attacks, tactical commands, rank-gated ability effects, style modifiers and victory rewards.
- Expedition domain: site/js/battle-core.js owns deterministic aggregate waves, bosses, Credits/Mastery, offline progress and automation.
- Meta progression: game-core.js/save-service.js own pack opening, collection rewards, resources, upgrades and save migration.
- Renderer/UI: site/app.js + index.html + styles.css display state and dispatch domain commands. No species stat tables/reward formulas in renderer.

## Shared model rules
- Save schema v3 stores collection.instances and squad instance IDs.
- Arena and Expedition resolve instance IDs through the same collection/catalog.
- Existing MVP uses one bonded instance per species. Duplicates feed that instance 5 fragments; rank 1 costs 10, rank 2 costs 25.
- Passive ability metadata is available at rank 0; active at rank 1; ultimate at rank 2.
- Arena pilot uses a temporary in-memory encounter; the persistent collection/profile remains in localStorage. Do not pay a victory twice within one session.

## Save integrity
save-service.js migrates schema v1 and v2 into v3 and preserves incremental/battle state, squad membership, pending pull state and fragments. Legacy duplicate quantity is converted to 5 fragments per additional copy. Unowned legacy fragments are retained in collection.orphanFragments and transferred if that species is discovered later. Unknown future versions are rejected without overwriting local data.

## Runtime 0.6.0
- creature-data.js: single species catalog.
- collection-core.js: specimen model, duplicate fragments, rank-up and squad adapter.
- arena-core.js: semi-auto active battle pilot. No Arena state is persisted; offline Arena is disabled.
- battle-core.js/incremental-core.js: aggregate Expedition, boss gates, Credits/Mastery, offline and upgrades.
- game-core.js/save-service.js: seeded pending pack transaction, schema v3 migration and shared rewards.
- app.js/HTML/CSS: Arena-first navigation and separate Archive/Collection/Capsules/Squad/Expedition screens.
- scripts/balance-lab.js: deterministic Expedition cohorts.

## Performance
Weak PC and Android browser. Arena ticks at a bounded interval, no heavy physics or runtime 3D. Prefer lightweight local atlas art, CSS shapes and DOM updates. Avoid fullscreen blur, large textures and unbounded particles. Physical device profiling is still required.

## Integrity
Active/offline Expedition share deterministic rules. Arena is never simulated offline. Rendering cannot change combat outcomes.
