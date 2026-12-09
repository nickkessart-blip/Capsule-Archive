# AI HANDOFF — Capsule Archive
Repository: nickkessart-blip/Capsule-Archive
Branch: main
Last reviewed: 2026-12-10
Runtime: 0.5.2
Last collection milestone: e98d79effd5ebd471be3e39ecf52da7453833601
Last pack milestone: ee4ab582cd4e2cac95d43650c8aa769e617b5474
Last rank-up UI milestone: b68ca9bd622469d8cade3ea7213af190e66cb022
Last successful 0.5.2 CI + Pages deployment: run 48415679404 (43/43 tests)
Last workflow fix: 81768ed9f2b43e55ed3e0d20365eac7161d7e63e
Last successful CI + Pages deployment: run 48415118666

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
- startPackOpening uses a reproducible seed; Credits and the exact pull are saved before reveal, so pending openings resume without rerolling or double-charging.
- battle-core reads combat profiles from the canonical creature catalog.
- Service-worker cache includes runtime domain modules and is versioned v03.
- GitHub Pages artifact names include the workflow attempt number so reruns do not collide.
- Album and Team UI display/select specimen instance records. Archive supports fragment-funded rank-up and shows passive/active/ultimate unlock state. XP gain/level progression and ability execution are not implemented.

## Not implemented
Arena encounter/controls/active ability execution, functional rank-up/XP UI, fully polished reveal sequence, per-rarity odds UX review, XP gain/level progression, multiple copies of the same species, Combat Protocol inventory, full offline summary, phone/low-end QA.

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
1. Prototype Arena control variants with the three starter creatures and compare tactical-command, semi-auto and direct-control approaches.
2. Build one short Arena encounter using the same CreatureInstance records as Expedition.
3. Connect Arena rewards to the shared collection; add XP/level progression only after defining how it improves combat.
4. Build a full offline summary, then mobile/low-end smoke tests.
