# AI Handoff — Capsule Archive

**Repository:** nickkessart-blip/Capsule-Archive  
**Branch:** main  
**State:** pre-production complete enough to begin implementation. No runtime code has been implemented or verified yet.

## Mandatory reading order
1. AGENTS.md
2. MASTER_PROMPT_RU.md
3. docs/GAME_BIBLE.md
4. docs/MVP_SCOPE.md and docs/ROADMAP.md
5. docs/TECHNICAL_ARCHITECTURE.md
6. docs/DECISIONS.md and docs/OPEN_QUESTIONS.md
7. docs/ART_BIBLE.md and docs/VISUAL_REFERENCE_GUIDE.md
8. docs/visual-prompts/*.md
9. docs/ASSET_CATALOG.md and research/REFERENCE_CATALOG.md
10. .opencode/skills/README.md and relevant skill files

## Canonical decisions
- Original IP. Bakugan is only a systems/mechanics reference; never copy protected designs, names, logos, UI or assets.
- Collection and pack opening are the primary product experience. Battle/expedition is a secondary resource loop.
- Web-first, offline-first static HTML/CSS/ES modules. DOM/CSS for application UI; Phaser only for reveal and battle scenes if justified.
- 2D pseudo-3D layered artwork, not a 3D runtime.
- Premium collectible-miniature look with expressive stylized fantasy-character proportions.
- Each species has a unique dormant form and a physical opening transformation.
- Two starter series: Wild Nature and Ancient Forces; distinguish by shape language and motifs, not just color/material.
- Five rarity tiers. Two pack types, each guarantees one creature. Published odds.
- Duplicate copies yield species fragments; overflow yields universal Archive Data.
- Initial offline reward cap: 8 hours, config-driven.
- Single-player/offline-first. Local versioned saves with migration and export/import.
- First content target: 15 species (8 Wild Nature, 7 Ancient Forces); only four polished species for the first vertical slice.
- Phaser 3.90 is the preferred initial candidate for reveal/battle, but first compare it with the user's 3.80 DevKit and measure performance. Do not adopt Phaser 4 without a demonstrated benefit.

## Immediate implementation sequence
1. Audit repository structure, existing DevKit, available skills and local run instructions. Do not overwrite or delete user files without evidence.
2. Run a tiny Phaser compatibility/performance spike for 3.80.0 vs 3.90.0; choose the simplest reliable option. Record actual results, not assumptions.
3. Build Slice A only: responsive app shell, navigation, placeholder screens, settings shell, local boot, error handling and a basic smoke test.
4. Commit code and docs together. Update ROADMAP, CHANGELOG and this handoff after each completed task.
5. Next implement a single end-to-end pack reveal with one original test creature, deterministic drop, physical transformation mockup and save persistence.
6. Only after reveal pipeline works, build collection grid and first four production-quality species.

## Required checks after each task
- Run the app locally via HTTP server, not file://.
- Check browser console for errors.
- Test desktop and narrow mobile viewport.
- Run domain tests if domain logic changed.
- Record exactly which checks passed/failed and any untested items.
- Commit every coherent task to main unless an explicit branch strategy is established.

## Important asset status
The three generated concept images are visible in the original ChatGPT conversation. Their prompts are preserved under docs/visual-prompts/. The PNG binaries have not yet been committed to GitHub. Do not fabricate repository paths or claim the image files are present. All final game assets still require original production artwork and proper asset records.

## Critical user constraints
The user is not a programmer and often works from an Android phone. Keep instructions short and executable. The target includes a low-end Intel i3 / 6 GB RAM / GeForce 620M-class PC. Avoid heavy shaders, large textures, excessive particles and unnecessary dependencies. Do not ask the user to reconnect GitHub; use the installed GitHub tools. Ask only when a genuinely product-critical choice cannot be resolved safely by a recommendation.
