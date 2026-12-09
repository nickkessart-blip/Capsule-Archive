# AI HANDOFF — Capsule Archive
Repository: nickkessart-blip/Capsule-Archive
Branch: main
Last reviewed: 2026-12-10
Runtime: 0.5.0
Last gameplay milestone: e98d79effd5ebd471be3e39ecf52da7453833601
Last workflow fix: 81768ed9f2b43e55ed3e0d20365eac7161d7e63e
Last successful CI + Pages deployment: run 48414503271

## Read first
README → AGENTS → MASTER_PROMPT_RU → GAMEPLAY_VISION → GAME_BIBLE → BATTLE_MODES_SPEC → COLLECTION_AND_PACKS → CORE_LOOP → INCREMENTAL_SYSTEMS → AUTO_BATTLE_SPEC → TECHNICAL_ARCHITECTURE → MVP_SCOPE → DECISIONS → OPEN_QUESTIONS → ROADMAP. Then inspect current source, tests, HEAD and Actions.

## Product direction
Bakugan Dimensions for creature collection, transformations, team-building and direct battles. Booster Pack Heroes for boosters, incremental economy, automatic waves, Mastery, bosses, chapters, automation and offline progress. One game:
- Arena / Direct Battles — control model open until prototype.
- Expedition / Auto Defense — automated waves and offline progression.
Both modes must use the exact same CreatureDefinition/CreatureInstance and squad.

## Implemented in 0.5.0
- creature-data.js: existing species in a canonical catalog; roles, base stats, three ability slots per species, transformation text stages and atlas references.
- collection-core.js: stable specimen instance IDs, one bonded instance per discovered species for MVP, duplicate feeding (+5 fragments), rank-up costs (10/25) and ability unlock metadata.
- Save schema v3; migrates old v1/v2 browser saves while preserving Credits, Mastery, battle/Expedition progress, squad, pending reveal and fragments.
- Squad stores instance IDs; game-core resolves them to species IDs for the current Expedition engine.
- battle-core reads combat profiles from the canonical creature catalog.
- Service-worker cache includes runtime domain modules and is versioned v03.
- GitHub Pages artifact names include the workflow attempt number so reruns do not collide.
- Album and Team UI now display/select specimen instance records. Rank UI and ability execution are not implemented.

## Not implemented
Arena encounter/controls/active ability execution, functional rank-up/XP UI, persistent seeded booster service, finished reveal sequence, multiple copies of the same species, Combat Protocol inventory, full offline summary, phone/low-end QA.

## Technical constraints
Static web, ES modules, no backend/runtime CDN. Keep battle and collection rules out of renderer. Do not fork creature stats between modes. Preserve schema migration. Mobile/weak PC: lightweight DOM/CSS, no heavy 3D or expensive effects.

## Commands
\`\`\`bash
npm install
npm run verify
npm run balance
python -m http.server 8000 --directory site
\`\`\`
Open http://localhost:8000, not file://.

## Current next tasks
1. Review the schema v3 commit and keep the new CI checks green.
2. Build the first deterministic seeded pack pool and persistent reveal flow around CreatureInstance claims.
3. Add a compact specimen detail/training UI for rank fragments.
4. Prototype Arena control variants with the three starter creatures.
5. Connect Arena encounter outcomes and rewards to the shared collection without bypassing Expedition balance.
6. Build a full offline summary, then mobile/low-end smoke tests.
