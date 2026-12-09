# ROADMAP — Capsule Archive

## Canonical direction
Bakugan Dimensions: collection, creature identity, team building and direct battles. Booster Pack Heroes: boosters, incremental economy, auto waves, Mastery, bosses, chapters and automation. One collection, two connected battle modes.

## Phase 0 — stabilize
- [x] Preserve deterministic Expedition simulator and offline parity.
- [x] Correct product documentation and define Arena/Expedition split.
- [x] Establish shared species definitions, specimen instances and schema v3 migration.
- [ ] Browser/mobile smoke tests and low-end profiling.

## Phase 1 — collection
- [x] Establish the existing prototype species in one canonical catalog; do not expand roster.
- [x] Define roles, shared combat stats, passive/active/ultimate ability metadata and transformation stages.
- [x] Add stable CreatureInstance IDs, squad instance references and duplicate fragments.
- [x] Add rank thresholds and ability unlock metadata.
- [x] Add functional Archive rank-up UI with fragment spending and ability unlock states.
- [ ] Implement specimen XP gain/level progression and define its impact on shared combat profiles.
- [x] Add reproducible seeded pool selection and persist pending result before reveal.
- [x] Charge Credits once in the domain transaction and block duplicate pending openings.
- [ ] Review exact per-rarity odds presentation and refine the reveal experience.
- [ ] Refine first 3–5 creatures and one complete transformation presentation.

## Phase 2 — Arena proof
- [ ] Prototype tactical commands, semi-auto active abilities and direct control.
- [ ] Select the simplest fun/readable control model.
- [ ] Build one short Arena battle using the exact same specimens as Expedition.
- [ ] Validate on phone and weak PC.

## Phase 3 — Expedition integration
- [x] Resolve squad specimen IDs through shared definitions in the existing auto simulator.
- [ ] Add readable per-creature feedback and boss identity.
- [ ] Add complete offline return summary.

## Phase 4 — vertical slice
Booster → reveal → collection → squad → Arena → rewards → upgrades → Expedition → offline return.

## Phase 5 — expansion
More chapters, creatures, pack pools, Combat Protocols, enemy traits and automation only after core loop is fun. Prestige is a late optional experiment.

## Current implementation 0.5.2
Shared data/collection model, schema v3 and Expedition foundation. Not a complete pack/Arena/vertical slice.
