# AGENTS.md — permanent rules for AI agents

## Start every task by reading
Read `README.md`, `MASTER_PROMPT_RU.md`, `docs/GAME_BIBLE.md`, both foundation documents, `docs/CORE_LOOP.md`, `docs/COLLECTION_AND_PACKS.md`, `docs/DEFENSE_BATTLE_SPEC.md`, `docs/MVP_SCOPE.md`, `docs/ROADMAP.md`, `docs/TECHNICAL_ARCHITECTURE.md`, `docs/DEVKIT_INTEGRATION.md`, `docs/DECISIONS.md`, `docs/OPEN_QUESTIONS.md`, and `docs/AI_HANDOFF.md`. Then inspect the actual source tree and relevant tests. Never assume a document or skill folder exists merely because an old prompt mentions it.

## Product canon
- The game has two equal foundations: **Bakugan Dimensions** for avatar/world/hub/collection/squad/RPG meta-structure, and **Booster Pack Heroes** for the pack-driven wave-defense/incremental progression loop.
- The intended game is an original 2D creature-collection strategy RPG with a navigable hub and real-time wave-based tower defense. It is not a passive idle collector.
- Every creature has a compact dormant collectible form and a readable physical transformation into its active figure.
- The persistent collection, three-creature squad, packs, battle, Mastery upgrades, chapter unlocks and hub must form one connected progression loop.
- Prototype 0.1.1 is legacy scaffolding. Do not mistake its tabs and timed power-check expedition for the target game.
- The long-term starter roster target is 15 original species across two series. Do not expand the roster ahead of the first proven gameplay vertical slice.
- The first battle prototype uses a compact three-lane defense layout around an original Archive Beacon. This is a scope constraint for testing, not a requirement to copy another game's layout.
- No PvP, trading, backend accounts, multiplayer, paid random packs, advertising, clans, chat or social MMO features in MVP.

## IP and asset safety
All shipped names, creatures, silhouettes, capsules, lore, UI, icons, audio and effects must be original or individually cleared for use. Bakugan and Booster Pack Heroes are design references, not asset sources. Never copy their specific characters, units, names, exact capsule/toy designs, UI layouts, screenshots, music, code or extracted files. Record every third-party asset's source, author, license, attribution, acquisition date and modifications in `docs/ASSET_CATALOG.md`.

Do not generate art unless the user explicitly asks for image generation in the current request.

## Technical constraints
- Static Web deployment first; no backend or runtime CDN dependency.
- Keep gameplay/domain rules independent from the renderer.
- Use a lightweight 2D runtime for the walkable hub and wave-defense scene only after a measured compatibility spike. DOM/CSS remains appropriate for menus, collection and forms.
- Preserve low-end PC and mobile-browser performance. Avoid full 3D, heavy shaders, large textures, excessive particles and unnecessary physics.
- All assets must be local and optimized.
- Save data must have an explicit schema version, migrations, validation and export/import.
- Battle progression and random pack selection must be deterministic under seeded tests.

## Required workflow
1. Inspect the current branch, HEAD, tree and affected source before editing.
2. State the measurable result and acceptance criteria.
3. Make one small vertical slice at a time.
4. Add unit tests for domain rules before expanding UI.
5. Keep content definitions data-driven and validate references.
6. Run `npm run verify` and relevant browser tests. Use the shared DevKit's Playwright tools where accessible.
7. Capture and visually inspect desktop and mobile layouts where tools permit.
8. Update the roadmap, decisions, handoff and changelog.
9. Commit each coherent completed task to `main`, unless the user explicitly requests another branch.
10. Report exactly what changed, the commit, tests actually run and any remaining limitations.

## Shared tooling
The Capsule Archive repo does not vendor the user's complete OpenCode skills. When `games-workspace` is available, read its `.opencode/skills/game-2d-phaser/SKILL.md`, `game-qa-playwright/SKILL.md` and `visual-review/SKILL.md`. See `docs/DEVKIT_INTEGRATION.md` for their exact paths and the scripts available. Do not invent missing skill content if the workspace is not available.

## Git and truthfulness
This repository is the source of truth for this project. The user has authorized routine commits without repeated permission requests. Never claim that a build, device test, deployment or visual review succeeded unless a tool result proves it. Verify repository visibility and deployment from GitHub rather than repeating stale documentation.
