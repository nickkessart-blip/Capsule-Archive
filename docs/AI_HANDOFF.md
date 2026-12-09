# AI Handoff — Capsule Archive

**Repository:** nickkessart-blip/Capsule-Archive  
**Branch:** main  
**Last reviewed:** 2026-12-09  
**State:** schema v2 is integrated with the incremental simulator; visible UI is only partially migrated.

## Canonical direction
- Main genre: incremental / idle creature collection.
- Booster Pack Heroes: booster pools, automatic auto-battler defense, wave scaling, Mastery upgrades and chapter bosses.
- Bakugan Dimensions: avatar, hub, creature archive, three-creature squad and RPG framing.
- Core play: auto combat → Credits/Mastery → boosters/upgrades → new creatures/protocols → stronger squad/automation → chapter boss → new pack pool.
- Offline progression uses the same simulator, initially capped at eight hours.
- Prestige is optional and deferred until after multiple chapters.
- No mandatory walking, twitch battle control or click-to-collect chores in the first slice.

## Verified implementation
- `site/js/incremental-core.js`: authoritative Credits/Mastery/wave/upgrades state and deterministic active/offline simulation.
- `site/js/save-service.js`: schema v2, validation and v1 migration.
- `site/js/game-core.js`: unified wallet; duplicate rewards grant fragments and Credits; active/offline calls share the same simulator.
- `site/app.js`: active progression ticks, header displays Credits/Mastery, and the hub has three working upgrade purchase controls. Affordability refreshes as passive resources accumulate.
- v1 migration preserves profile, level/XP, owned species, fragments, team/style, pending pack, gems; legacy coins become Credits.
- No duplicate `coins` field exists in v2.
- `tests/game-core.test.js` now checks migration and shared active/offline simulation.
- `tests/incremental-core.test.js` retains the 11 progression tests.

## Known incomplete work
- The legacy expedition presentation still exists and is not yet a real enemy/team/boss simulator.
- Upgrade controls exist for Combat Power, Credit Yield and Mastery Yield; balance and costs remain prototype values.
- Packs are still legacy creature-only pools and use the old random source.
- No chapter/boss gate, Combat Protocols, offline summary screen or automation policy yet.
- No browser integration, Playwright, Android or low-end PC QA has been performed for this slice.

## Next tasks
1. Implement deterministic team/enemy/boss auto-battle simulation and chapter milestones.
2. Build the balance lab for active 5/15/30/60-minute and offline 1/4/8-hour cohorts.
3. Add upgrade controls and an offline return summary.
4. Add seeded creature/Protocol packs and transparent fragment conversion.
5. Replace the legacy expedition UI with an auto-battle visualization.
6. Update handoff/tests and commit each coherent slice.

## Local preview
```bash
python -m http.server 8000 --directory site
```
Open `http://localhost:8000`; do not use `file://`.
