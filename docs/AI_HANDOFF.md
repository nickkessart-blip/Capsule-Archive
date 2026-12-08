# AI Handoff — Capsule Archive

**Repository:** nickkessart-blip/Capsule-Archive  
**Branch:** main  
**Last reviewed:** 2026-12-09  
**Current state:** design pivot documented; legacy 0.1.1 prototype remains the only deployed game build.

## Verified GitHub facts
- Default branch: `main`.
- Repository visibility is **public** according to GitHub API on 2026-12-09. Previous statements that it is private were inaccurate/stale.
- Pages URL: https://nickkessart-blip.github.io/Capsule-Archive/
- Last previously verified successful Pages workflow: run 48187843967.
- Research PDFs and DOCX are present under `research/`.
- No `.opencode/skills/` directory is present in the current Git tree.

## Product canon
- Bakugan Dimensions = avatar/player identity, navigable hub, persistent collection, three-creature squad, roles/stats/skills and RPG progression.
- Booster Pack Heroes = chapter-specific packs, active wave defense, Mastery upgrades and boss-gated pack/chapter unlocks.
- Combined target = original 2D browser creature-collection strategy RPG with a walkable hub and real-time three-lane defense.
- Loop = hub → prepare three creatures → defend Archive Beacon → buy/open packs between waves → discover creatures/Protocols → earn Mastery → boss → unlock new pack pool → return to hub.
- The current power-check expedition is obsolete as a target system.

## Current code: legacy 0.1.1
- `site/index.html`, `site/styles.css`, `site/app.js`.
- `site/js/game-data.js`: six placeholder species, two creature-only pack pools and initial schema-v1 save.
- `site/js/game-core.js`: save validation, weighted pack draw, duplicate claim, team power, offline reward cap and simple expedition result.
- `tests/game-core.test.js`: ten Node tests.
- `npm run verify`: syntax checks and tests.
- PWA manifest, Service Worker and two placeholder WebP art crops.

## Known gaps
- No avatar movement or navigable hub.
- No wave spawning, lanes, Beacon health, actual battle simulation or boss.
- Current expedition is a power-threshold result, not a battle.
- No in-run boosters or Combat Protocols.
- No Mastery upgrade system or chapter gates.
- No v1 → v2 save migration.
- No browser integration tests or physical Android QA completed.

## Next milestone
Build a measured tiny runtime comparison, define save schema v2 and then implement the hub and deterministic three-lane defense slice. Do not mass-expand content until one chapter loop works.

## Local preview
```bash
python -m http.server 8000 --directory site
```
Open `http://localhost:8000`; do not use `file://`.

## Truthful reporting
Commit each coherent milestone. State the exact commit, tests actually run, visual/device QA status and next slice. Do not call the new game playable until the full hub-to-boss loop exists.
