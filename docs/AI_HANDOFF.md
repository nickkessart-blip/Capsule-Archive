# AI Handoff — Capsule Archive

**Repository:** nickkessart-blip/Capsule-Archive  
**Branch:** main  
**Last reviewed:** 2026-12-09  
**State:** incremental-first design is canonical; a standalone incremental progression module and 11 tests exist. The deployed UI is still legacy 0.1.1.

## Verified repository facts
- Default branch: `main`.
- GitHub API reports repository visibility as public.
- Pages URL: https://nickkessart-blip.github.io/Capsule-Archive/
- The previous legacy Pages deployment was successful before this design/core change.
- Research PDFs/DOCX are under `research/`.
- Shared tooling and Phaser/Playwright skills are documented in `docs/DEVKIT_INTEGRATION.md`.

## Canonical direction
- Main genre: incremental / idle creature collection.
- Booster Pack Heroes: booster pools, automatic auto-battler defense, wave scaling, Mastery upgrades and chapter bosses.
- Bakugan Dimensions: avatar, hub, creature archive, three-creature squad and RPG framing.
- Core play: auto combat → Credits/Mastery → boosters/upgrades → new creatures/protocols → stronger squad/automation → chapter boss → new pack pool.
- Offline progression uses the same simulator, initially capped at eight hours.
- Prestige is optional and deferred until after multiple chapters.
- No mandatory walking, twitch battle control or click-to-collect chores in the first slice.

## New incremental foundation
- `site/js/incremental-core.js`: creates and validates a separate incremental state, calculates wave/credit/mastery rates, prices upgrades exponentially, applies upgrades transactionally and simulates bounded offline time.
- `tests/incremental-core.test.js`: 11 unit tests for state, costs, rates, purchases, wave completion, offline cap, clock rollback and deterministic simulation.
- This module is not yet wired into `site/app.js` or the legacy v1 save. It is a tested foundation only; do not claim the full incremental game is integrated.
- Initial balance numbers are placeholders for simulation, not final tuning.

## Existing legacy runtime
- `site/index.html`, `site/styles.css`, `site/app.js`.
- `site/js/game-data.js` and `game-core.js`: six prototype species, two creature-only packs, schema-v1 save and power-check expedition.
- `tests/game-core.test.js`: ten legacy domain tests.
- The old eight-hour coin-only offline reward is insufficient for the new design.

## Next work
1. Integrate the new progression state into save schema v2 and migrate v1 without losing owned species/currency/fragments.
2. Replace abstract wave timing with team-, enemy-, boss- and chapter-aware automatic battle simulation.
3. Add balance sweeps for active sessions and offline periods.
4. Implement seeded creature/Protocol booster pools and fragment conversion.
5. Only after the economy is coherent, connect the UI and renderer.
6. Use the shared DevKit smoke/capture/play-test and visual-review scripts when available.

## Important limits
No browser UI integration, Playwright run, physical Android test or low-end hardware benchmark has been performed for the new module. The legacy Pages deployment does not demonstrate the new incremental design.

## Local preview
```bash
python -m http.server 8000 --directory site
```
Open `http://localhost:8000`; do not use `file://`.

## Reporting
Report exact commit, unit-test output, balance-simulation coverage, browser/device QA status and which systems remain unintegrated.
