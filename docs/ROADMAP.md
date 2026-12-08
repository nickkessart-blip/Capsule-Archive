# Roadmap — Capsule Archive

## Legacy baseline: 0.1.1
- [x] Static browser prototype, collection, pack buttons, CSS reveal, local save and export/import.
- [x] Ten domain unit tests and Pages workflow.
- [x] Save-reset bug fix and successful deployment.
- [ ] Full browser/Android playtest.
- [ ] No real wave-defense gameplay exists yet.

## Design pivot 0.2.0 — completed in documentation
- [x] Establish Dimensions as the world/avatar/collection/squad/RPG foundation.
- [x] Establish Booster Pack Heroes as the pack/wave-defense/Mastery/boss progression foundation.
- [x] Replace the idle-expedition target with active three-lane defense.
- [x] Define a compact walkable hub and the first gameplay vertical slice.
- [x] Record the new canon in Game Bible, core loop, battle, packs and AI-agent rules.

## Next: 0.2.1 — technical and data foundation
1. Inspect available DevKit/runtime templates and read `docs/DEVKIT_INTEGRATION.md`.
2. Build the same tiny hub movement and lane-defense scene in Phaser 3.80.0 and 3.90.0; include Phaser 4 only if there is a concrete benefit.
3. Use shared DevKit smoke, capture, play-test and visual scripts; measure startup, local payload, frame time, memory and touch input.
4. Choose the simplest renderer that passes the target requirements.
5. Design version-2 save model and migrate v1 data without losing valid collection/currency.
6. Extract validated definitions for species, specimens, protocols, pack pools, enemies, waves and chapters.
7. Add deterministic tests for pack pulls, lane assignments, combat, Beacon damage and reward retention.

## Slice A — navigable hub
- [ ] Small 2D hub room/plaza with controllable Archivist avatar.
- [ ] Archive, Pack Terminal, Training Station and Chapter Gate.
- [ ] Keyboard/mouse and mobile touch movement.
- [ ] Interactions, doors/routes, hub-to-arena transition.
- [ ] Save/reload position only if it improves the experience; do not overbuild world simulation.

## Slice B — playable defense
- [ ] Three approach lanes and Archive Beacon health.
- [ ] Three distinct starter creatures and roles.
- [ ] Two regular enemy archetypes and one boss.
- [ ] Five waves, intermissions, boss phase and victory/loss.
- [ ] Automated basic attacks plus lane priority and at least one player Protocol.
- [ ] Deterministic simulation and battle state persistence.

## Slice C — Booster Pack Heroes loop adaptation
- [ ] Battle Credits earned from combat.
- [ ] Chapter-specific booster pool and between-wave pack purchase.
- [ ] Creature or Combat Protocol pull and durable reveal/claim.
- [ ] New discoveries saved permanently, duplicates become fragments.
- [ ] Reserve swap during intermissions.
- [ ] Mastery rewards and three meaningful permanent upgrades.
- [ ] Boss clear unlocks next chapter and pack pool.

## Slice D — complete vertical slice and QA
- [ ] Hub → prepare → defend → open pack → upgrade → boss → unlock → return.
- [ ] v1 → v2 save migration, backup/export/import and invalid-save recovery.
- [ ] Browser integration tests and console/network checks.
- [ ] Desktop and mobile visual review.
- [ ] Performance profiling and reduced-motion behavior.

## Later
- [ ] Expand to 15 original creatures across Wild Nature and Ancient Forces.
- [ ] Additional chapters, bosses, enemy archetypes, booster pools and protocols.
- [ ] Further avatar customization, optional missions and hub NPCs.
- [ ] Android/desktop wrappers only after stable Web runtime.

Do not expand art/content volume or add passive idle systems ahead of a proven complete chapter.
