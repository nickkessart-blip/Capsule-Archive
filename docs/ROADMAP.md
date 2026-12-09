# ROADMAP — Capsule Archive

## Canonical direction
Bakugan Dimensions: collection, creature identity, transformation, team-building and direct battles. Booster Pack Heroes: boosters, incremental economy, auto waves, Mastery, bosses, chapters, automation and offline progress. One collection, two connected battle modes. Arena is the primary entry screen; Expedition is a secondary progression mode.

## Phase 0 — stabilize
- [x] Preserve deterministic Expedition simulator and offline parity.
- [x] Correct product documentation and define Arena/Expedition split.
- [x] Establish shared species definitions, specimen instances and schema v3 migration.
- [ ] Browser/mobile smoke tests and low-end profiling.

## Phase 1 — collection
- [x] Establish the existing prototype species in one canonical catalog; do not expand roster.
- [x] Define roles, shared combat stats, passive/active/ultimate ability metadata and transformation stages.
- [x] Add stable CreatureInstance IDs, squad instance references and duplicate fragments.
- [x] Add rank thresholds, ability unlock metadata and functional Archive rank-up UI.
- [x] Add reproducible seeded pool selection, persist pending result before reveal and charge Credits once.
- [ ] Implement specimen XP gain/level progression and define its impact on shared combat profiles.
- [ ] Refine the first three creatures and one complete transformation presentation.

## Phase 2 — Arena proof
- [x] Prototype semi-auto controls: automated basic attacks + manual Focus/Guard commands.
- [x] Build one short training encounter using the same CreatureInstance records as Expedition.
- [x] Add first rank-gated role abilities and one-time Credits/Mastery victory reward.
- [x] Replace the idle-style landing dashboard with an Arena-first game interface.
- [x] Persist Arena encounter state across reloads with squad compatibility validation.
- [ ] Playtest on phone and desktop; validate engagement, timing, legibility and performance.
- [ ] Tune enemy HP, attack timing, commands, abilities and reward values from playtest observations.
- [ ] Add enemy telegraph/variety and stronger encounter presentation.

## Phase 3 — Expedition integration
- [x] Resolve squad specimen IDs through shared definitions in the existing auto simulator.
- [ ] Add readable per-creature feedback and boss identity.
- [ ] Add complete offline return summary.
- [ ] Connect Arena result milestones and specimen XP into the shared progression without bypassing Expedition balance.

## Phase 4 — vertical slice
Booster → reveal → collection → squad → Arena → rewards → upgrades → Expedition → offline return.

## Phase 5 — expansion
More chapters, creatures, pack pools, Combat Protocols, enemy traits and automation only after core loop is fun. Prestige is a late optional experiment.

## Current implementation 0.6.1
Arena-first UI, visible three-creature Arena staging with action pulses, Expedition defence-field visualization, species-colored capsule reveal, shared collection/instance model, seeded capsules, functional rank-up, schema v3 and deterministic Expedition foundation. This is not a finished Arena or complete vertical slice.
