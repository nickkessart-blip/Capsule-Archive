# TECHNICAL ARCHITECTURE — Capsule Archive

## Platform
Static HTML/CSS/JavaScript ES modules, GitHub Pages compatible. No backend/runtime CDN in MVP.

## Domain boundaries
- Shared creature/collection: species definitions, owned instances, roles, abilities, ranks, protocols and squad.
- Arena: active encounter state, tactical commands/cooldowns and rewards; to be prototyped.
- Expedition: deterministic wave simulation, bosses, Credits/Mastery, offline progress and automation.
- Meta progression: boosters, research, upgrades, chapters, saves.
- Renderer/UI: displays state and sends commands; never owns reward math.

## Current implementation 0.4.1
incremental-core.js: Credits/Mastery and upgrades. battle-core.js: aggregate Expedition simulator. save-service.js: schema v2 and migrations. game-core.js: active/offline same simulator. app.js/index.html/styles.css: current prototype UI/automatic battle dashboard. balance-lab.js: deterministic cohorts. Tests cover battle/game/incremental core.

## Required evolution
1. Extract shared CreatureDefinition and CreatureInstance.
2. Keep Expedition pure and deterministic.
3. Create Arena encounter model independent of renderer.
4. Share base stats/abilities with explicit mode adapters.
5. Add seeded pack service and persistent reveal result.
6. Version save schema before adding specimen/protocol data; preserve current saves.
7. Add event summaries and offline summary.
8. Add browser smoke tests.

## Performance
Weak PC and Android browser. Avoid full 3D, heavy shaders, large textures and unbounded particles. Prefer lightweight 2D and event-driven simulation. Benchmark before selecting renderer.

## Integrity
Active/offline Expedition share deterministic rules. Arena is not simulated offline. Rendering cannot change battle outcomes.