# Changelog

## [0.2.3-incremental-core] - 2026-12-09
- Corrected product hierarchy: Capsule Archive is incremental-first; Booster Pack Heroes leads the gameplay model and Bakugan Dimensions provides world/RPG/collection framing.
- Replaced manual real-time defense direction with automatic wave progression as the resource engine.
- Defined Credits, Mastery and Species Fragments; compounding upgrade curves; automation ladder; first-class offline simulation; and deferred optional prestige.
- Rewrote Game Bible, core loop, defense, MVP, roadmap and AI instructions around the incremental genre.
- Added `docs/INCREMENTAL_SYSTEMS.md`.
- Added renderer-independent `site/js/incremental-core.js` with state validation, rates, exponential upgrade costs, transactions, wave progression and bounded offline progress.
- Added 11 unit tests for the incremental core. The module is not yet integrated with the legacy UI/save.

## [0.2.1-devkit-audit] - 2026-12-09
- Inspected the user's games-workspace and GameDevkit repositories.
- Recorded the local Phaser 3.80.0 DevKit template, MIT license, scene/input structure, and shared Playwright smoke/capture/play-test plus visual-review tooling.
- Added exact paths to Phaser, Playwright QA and visual-review OpenCode skills.
- Documented that the survival-shooter sample is only a technical reference, not Capsule Archive gameplay.
- Recorded Phaser version candidates; no target-hardware benchmark has yet been run.

## [0.2.0-design-pivot] - 2026-12-09
- Established Bakugan Dimensions and Booster Pack Heroes as design references.
- Marked the deployed 0.1.1 tab-based prototype as legacy scaffolding.
- Corrected stale repository visibility and research-file statements based on GitHub API/tree.

## [0.1.1] - 2026-12-09
- Fixed the Settings → Reset Save action.
- Confirmed successful GitHub Pages deployment and recorded the legacy preview URL.

## [0.1.0-playable] - 2026-12-09
- Added responsive browser shell, profile, collection, boosters, team and expedition screens.
- Added CSS capsule-opening animation, local save, export/import, duplicate fragments and coin-only eight-hour offline bonus.
- Added PWA shell, game-data/core modules and ten legacy unit tests.


## 0.3.0 — Incremental runtime integration
- Added schema v2 save creation, validation and v1 migration.
- Preserved profile, collection, team, fragments and pending booster state; converted legacy coins into Credits.
- Connected active and offline progress to the same incremental simulator.
- Removed the duplicate coin wallet from schema v2 and exposed Credits/Mastery in the header.
- Added migration and active/offline parity tests.

- Added hub upgrade cards wired to the tested incremental purchase transaction.
- Imported v1 saves now migrate through the same safe schema converter.

## 0.4.0 — Deterministic automatic battle
- Added role-based squad stats for the six current creatures.
- Added deterministic standard, elite and boss encounters with wave scaling and survival checks.
- Added boss gates at waves 10, 25 and 45; victories unlock chapters, defeat stops progress without removing prior rewards.
- Routed active and offline progression through the same battle simulator.
- Replaced the manual expedition screen with an automatic battle dashboard.
- Added battle-state persistence and compatibility migration for existing v2 saves.
- Added battle simulation tests and a deterministic active/offline balance lab.
- Balance values remain prototypes; browser/mobile and low-end device QA remain outstanding.

## 0.4.1 — Balance lab refinement
- Added a balanced one-purchase-per-minute strategy alongside combat-first and economy-first comparisons; the starter squad reaches wave 45 with balanced or combat-first investment, while economy-first stalls at wave 25.
- Added syntax validation for the balance lab script and made its execution part of full verification.
