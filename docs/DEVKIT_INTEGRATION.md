# DevKit integration notes

**Reviewed:** 2026-12-09. The user's shared `games-workspace/_devkit` contains an offline Phaser 3.80.0 starter, MIT license, scene/input examples and Playwright QA tooling.

## Reuse
- Phaser 3.80.0 vendor packaging and local version/license files.
- Boot/scene lifecycle, Scale.FIT and input patterns.
- `smoke.mjs`, `capture.mjs`, `play-test.mjs`, `visual.mjs`.
- OpenCode skills: `.opencode/skills/game-2d-phaser/SKILL.md`, `game-qa-playwright/SKILL.md`, `visual-review/SKILL.md`.

## Do not reuse as product design
The sample is a top-down survival shooter. Its weapons, player ship, waves, balance, UI and art are not Capsule Archive. Our battle is an incremental auto-battler, not an active shooter or manual tower-defense mission.

## Runtime boundary
Phaser/Canvas visualizes the compact hub and automatic battle while the application is open. It must not own wave rewards, pack outcomes, upgrade costs or offline progress. All such values are calculated by pure JavaScript domain simulation and remain consistent when the renderer is closed.

## Version decision
The available local template uses Phaser 3.80.0. Compare with local Phaser 3.90.0 only after the incremental domain and save contracts are stable. Phaser 4.2.1 is an optional research candidate, not an assumed upgrade. No benchmark on the target laptop is claimed.
