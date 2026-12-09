# Roadmap — Capsule Archive incremental-first development

## Legacy baseline: 0.1.1
- [x] Static browser prototype, collection, pack buttons, CSS reveal, local save and export/import.
- [x] Ten original domain unit tests and Pages workflow.
- [x] Save-reset bug fix and successful deployment.
- [ ] Browser/Android playtest.
- [ ] The legacy expedition is only a timed team-power check, not an auto-battle.

## Design correction 0.2.2 — incremental-first
- [x] Clarified Booster Pack Heroes as primary incremental gameplay reference.
- [x] Clarified Dimensions as supporting avatar/hub/collection/RPG reference.
- [x] Replaced active tower-defense target with automatic incremental defense simulation.
- [x] Defined Credits, Mastery and Species Fragments.
- [x] Defined exponential upgrade costs, offline simulation, automation ladder and deferred prestige.
- [x] Added `docs/INCREMENTAL_SYSTEMS.md`.
- [x] Added renderer-independent `site/js/incremental-core.js` and 11 unit tests.

## Completed slice 0.4.0 — incremental battle integration
- [x] Schema v2 and v1/earlier-v2 compatibility migration.
- [x] Active/offline progression routed through the same battle simulator.
- [x] Role-based squad, enemy scaling, elites and boss gates.
- [x] Boss victories unlock chapters; defeat preserves prior wave rewards.
- [x] Automatic battle dashboard replaces manual expedition action.
- [x] Deterministic 5/15/30/60-minute and 1/4/8-hour balance lab.

## Next milestone: 0.4.1 — tune and deepen combat

1. Add the new progression state to save schema v2 and write a safe v1 → v2 migration.
2. Preserve valid 0.1.1 profile, species ownership, fragments and currencies during migration.
3. Expand the incremental engine from abstract wave timing to the actual automatic squad/enemy/boss progression model.
4. Add seeded pack pools with both creature and Combat Protocol results.
5. Build a balance simulation that sweeps 5/15/30/60-minute sessions and 1/4/8-hour offline returns.
6. Tune upgrade costs, reward growth, wave difficulty and offline/active reward parity.

## Slice A — incremental core integration
- [ ] Versioned save v2, migration, export/import and recovery.
- [ ] Credits/Mastery/Fragments and transactional purchase/claim rules.
- [ ] Automatic wave progression with team/upgrade effects.
- [ ] Offline summary using the same simulator.
- [ ] Unit and balance-simulation tests.

## Slice B — collection and packs
- [ ] Three starter species and one chapter pack pool.
- [ ] Creature and Protocol pull schema, visible odds and pending result recovery.
- [ ] Duplicate fragment conversion and species rank-up.
- [ ] Reveal presentation and first manual opening.
- [ ] Optional batch/auto-open unlock with budget and stop rules.

## Slice C — presentation
- [ ] Compact archive hub with avatar and one-tap functional stations.
- [ ] Automatic battle visualization; same simulation while app is closed.
- [ ] Collection, pack, training, chapter and result screens.
- [ ] Small enemy set and one boss presentation.
- [ ] Responsive DOM UI plus lightweight 2D scenes where justified.

## Slice D — progression and QA
- [ ] Boss clear unlocks second chapter/pack pool.
- [ ] Mastery research and first automation unlock.
- [ ] Browser integration, offline idempotency and save migration tests.
- [ ] Desktop/mobile visual review and low-end profiling.
- [ ] Deployment and playtest documentation.

## Later
- [ ] Expand toward 15 original creatures and more chapter pools.
- [ ] Add further automation layers, protocols and meaningful upgrade branches.
- [ ] Test optional Archive Recalibration/prestige after multiple chapters.
- [ ] Add avatar movement/world expansion only if it improves the core loop.
- [ ] Android/desktop wrappers only after stable Web play.

Do not build more art or an elaborate map ahead of validated progression pacing.
