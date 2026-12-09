# AGENTS.md — permanent rules for AI agents

## Start every task by reading
Read `README.md`, `MASTER_PROMPT_RU.md`, `docs/GAME_BIBLE.md`, `docs/INCREMENTAL_SYSTEMS.md`, both foundation documents, `docs/CORE_LOOP.md`, `docs/COLLECTION_AND_PACKS.md`, `docs/DEFENSE_BATTLE_SPEC.md`, `docs/AUTO_BATTLE_SPEC.md`, `docs/MVP_SCOPE.md`, `docs/ROADMAP.md`, `docs/TECHNICAL_ARCHITECTURE.md`, `docs/DEVKIT_INTEGRATION.md`, `docs/DECISIONS.md`, `docs/OPEN_QUESTIONS.md` and `docs/AI_HANDOFF.md`. Then inspect the actual source tree and tests.

## Product canon
- Capsule Archive is an **incremental creature-collection game first**. It must progress without constant clicks or manual battle babysitting.
- Booster Pack Heroes is the primary gameplay reference for booster pools, auto-battler defense, wave growth, Mastery upgrades and chapter bosses.
- Bakugan Dimensions supplies avatar identity, hub/world framing, permanent creature collection, three-creature squad and RPG-style growth.
- Automatic combat is the production/progression engine. Player agency is primarily pack choice, squad/formation, upgrade order, chapter decisions and automation policies.
- Offline progress is a first-class feature using the same domain rules, initially capped at eight hours.
- Automation is a reward layer. Routine attacks/rewards are automatic from the start; batch openings and auto-buy policies unlock later with explicit limits.
- Prestige is a later optional meta layer; do not force a reset in the first chapter.
- The deployed 0.1.1 prototype is legacy scaffolding. Its timed power-check expedition is not the target battle mode.
- Do not expand to 15 species until the incremental economy, pack loop, auto-battle and offline calculations are validated.
- No PvP, trading, backend accounts, paid random packs, advertising, clans, chat or social MMO features in MVP.

## Economy rules
- Begin with three resources: Credits, Mastery and Species Fragments.
- Credits buy boosters and early economy/combat upgrades.
- Mastery buys permanent research and automation.
- Species Fragments improve the specific creature that produced the duplicate.
- Avoid redundant currencies, click spam and unbounded exponential costs.
- Every upgrade must have a measurable effect and a balance-simulation test.
- Offline progress must use the same simulator as active progression, be capped, idempotent and safe under clock rollback.

## IP and asset safety
All shipped names, creatures, silhouettes, capsules, lore, UI, icons, audio and effects must be original or individually cleared for use. Bakugan and Booster Pack Heroes are design references, not asset sources. Record each third-party asset's source, author, license, attribution, acquisition date and modifications in `docs/ASSET_CATALOG.md`.

Do not generate art unless the user explicitly asks for image generation in the current request.

## Technical constraints
- Static Web deployment first; no backend or runtime CDN dependency.
- Keep gameplay/economy rules independent from renderer.
- The battle scene visualizes domain simulation; it must not be the source of truth for rewards or offline progress.
- Use event-based or bounded-step simulation, not expensive per-frame loops for long idle intervals.
- Preserve low-end PC/mobile performance; avoid full 3D, heavy shaders, large textures and excessive particles.
- Save data requires schema versioning, migration, validation and export/import.
- Seed random pack results and test deterministically.

## Required workflow
1. Inspect branch, HEAD, tree and affected source before editing.
2. Define measurable result and acceptance criteria.
3. Build the economy/simulation layer before polishing visual scenes.
4. Add unit tests for rates, costs, progression, offline time and save migration.
5. Keep content/balance data-driven.
6. Run `npm run verify` and the shared DevKit browser QA tools when available.
7. Capture and visually inspect desktop/mobile when tools permit.
8. Update decisions, roadmap, handoff and changelog.
9. Commit every coherent task to `main`, unless the user explicitly requests otherwise.
10. Report exactly what changed and which checks actually ran.

## Shared tooling
Read `docs/DEVKIT_INTEGRATION.md`. When `games-workspace` is available, use its Phaser, Playwright QA and visual-review skills. Do not invent missing skill contents.

## Git and truthfulness
The user has authorized routine commits without repeated permission requests. Never claim a build, device test, deployment or visual review succeeded unless a tool result proves it. Verify repository visibility and deployment from GitHub rather than repeating stale documentation.
