# AI HANDOFF — Capsule Archive
Repository: nickkessart-blip/Capsule-Archive
Branch: main
Last reviewed: 2026-12-10
Runtime: 0.6.1
Last UI milestone: Arena-first interface, commit 48477ae37c93b194bf7ebc7dc3421c340618c5ff
Last Arena core milestone: semi-auto encounter, commit 0e1a4b8c309e235fc9f390e8ec3c4f8bfdb91c0c
Latest combat-style/CI wiring: b4c2954420c5a35979fcbb6daa577479f808c06c
Latest Arena tick-test fix: 530cb437eea80fe44988cb22e92dcc53af6411b9
Arena default-launch routing fix: 350ec1fc730108edc85b9998d790440b0fc8350a
Latest successful CI + Pages before visual pass: run 48420251835 successful
Arena resume/persistence: implemented; CI run 48420251835 successful\nVisual gameplay pass: commit 8daa8503ba12c38c1faf8be3fa502378b3915b6f; CI pending

## Read first
README → AGENTS → MASTER_PROMPT_RU → GAMEPLAY_VISION → GAME_BIBLE → BATTLE_MODES_SPEC → ARENA_PROTOTYPE_SPEC → COLLECTION_AND_PACKS → CORE_LOOP → INCREMENTAL_SYSTEMS → AUTO_BATTLE_SPEC → TECHNICAL_ARCHITECTURE → MVP_SCOPE → DECISIONS → OPEN_QUESTIONS → ROADMAP. Then inspect current source, tests, HEAD and Actions.

## Product direction
Bakugan Dimensions for creature collection, transformations, team-building and direct battles. Booster Pack Heroes for boosters, incremental economy, automatic waves, Mastery, bosses, chapters, automation and offline progress. One game: Arena + Expedition on the same roster/save.
The first screen is Arena, not an idle dashboard.

## Implemented in 0.6.0
- Shared species catalog, CreatureInstance collection, squad IDs, v1/v2 → v3 save migration, seeded pack transaction and rank-up UI.
- Arena-first UI: battlefield landing screen; separate Archive, Collection, Capsules, Squad and Expedition screens. Responsive desktop/mobile layout.\n- Arena presentation places the three actual squad creatures opposite the Rift opponent; attack, ability and hit pulses use light CSS transforms.\n- Expedition presentation shows squad, Archive Tower and regular/elite/boss threat markers. The underlying battle remains the deterministic aggregate simulator; displayed enemies are not independent AI actors.\n- Capsule reveal shows sealed-form → active-form labels and species palette.
- arena-core.js: semi-auto encounter using actual squad instance IDs and shared combat profiles; automatic basic attacks, enemy counterattacks, Guardian frontline targeting, Support healing, Focus/Guard commands, rank-gated active/ultimate abilities, style modifiers and one-time 75 Credits + 8 Mastery reward.
- One training opponent only. Arena session is stored separately in localStorage and can resume after reload when the saved squad still matches. Combat pauses while outside Arena and during reload; no offline battle simulation. Invalid or mismatched snapshots are discarded safely.
- Expedition remains the deterministic aggregate wave simulator, economy, bosses and offline progression in its separate secondary screen.
- GitHub Actions validation includes arena-core.js; 51 domain tests pass on the last code commit; GitHub Pages deployment succeeded.

## Not implemented / limitations
Arena enemy roster, multi-enemy fights, targeting, movement, full animation/VFX, Arena boss encounter, ability-specific balance pass, independent Expedition enemy AI, creature XP/level progression, complete transformation presentation, pack batch-opening, Combat Protocols, full offline summary, physical Android/weak-PC QA.

## Technical constraints
Static web, ES modules, no backend/runtime CDN. Do not fork creature stats between modes. Preserve schema migration. Mobile/weak PC: lightweight DOM/CSS, no heavy 3D or expensive effects. Keep Arena-first hierarchy; never restore the old idle dashboard as the landing screen.

## Commands
\`\`\`bash
npm install
npm run verify
npm run balance
python -m http.server 8000 --directory site
\`\`\`
Open http://localhost:8000, not file://.

## Next tasks
1. Playtest Arena resume after reload, squad-change invalidation, victory reward claim and browser storage failure handling.
2. Playtest the single Arena fight on desktop and phone; confirm commands, cooldown readability, timer/HP readability and time-to-win.
3. Adjust encounter HP/attack/reward based on observed result.
4. Add one enemy telegraph/multiple enemy choice only after the control loop feels satisfying.
5. Add battle feedback for distinct creature attacks, then prepare Arena reward → development → Expedition vertical slice.
6. Add XP/level progression only after defining how levels affect shared combat profiles.
