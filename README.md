# CAPSULE ARCHIVE
**Runtime:** 0.6.1 Arena + Expedition visual combat pass. **Updated:** 2026-12-10.
**Live preview:** https://nickkessart-blip.github.io/Capsule-Archive/

## Product identity
Capsule Archive combines Bakugan Dimensions and Booster Pack Heroes. Creature discovery, transformation, collection, team-building and direct battles are the emotional core. Boosters, Credits, Mastery, Expedition waves, bosses and offline progress provide long-term progression.

## Two connected modes
- **Arena / Direct Battles:** the first screen and active combat mode. Runtime 0.6.0 uses a semi-auto control pilot: creatures attack automatically; the player times Focus/Guard commands and unlocked specimen abilities.
- **Expedition / Auto Defense:** the existing deterministic aggregate wave simulator, economy, bosses and offline progression.
Both modes use the same CreatureDefinition, CreatureInstance and three-slot squad. No separate rosters or duplicate stat tables.

## Implemented
- Canonical six-species catalog, roles, shared combat stats, passive/active/ultimate data and transformation metadata.
- Stable specimen instances, persistent collection, squad IDs, duplicate fragments, rank-up UI and rank-gated abilities.
- Save schema v3 with v1/v2 migration.
- Seeded capsule selection; Credits and the exact pull are saved before reveal, with one-time charging.
- Arena core on shared collection instances: automated basic attacks, enemy counterattacks, Guardian frontline protection, Support healing, Focus/Guard commands, rank-unlocked abilities and one-time victory reward. Arena stage now visibly stages all three squad creatures against the opponent with lightweight attack/hit feedback.
- Arena-first interface: battlefield as the landing screen; separate Archive, Collection, Capsules, Squad and Expedition screens. Responsive layout for desktop/mobile.
- Expedition continues to use the deterministic aggregate simulator, boss gates, Credits/Mastery and offline cap of 8 hours. Its visual field now presents the defending squad, Archive Tower and wave/elite/boss threat. The enemy figures are illustrative markers, not individually simulated enemies.

## Arena 0.6.0 limitations
This is a combat proof, not a finished battle game: one training enemy, one encounter type, no movement, no target selection, no multi-enemy formations, no PvP, no online co-op, and no Arena offline simulation. Arena encounter snapshots are stored locally and resume after reload if the saved squad still matches; combat does not advance offline or while another screen is open. Enemy presentation is a lightweight CSS prototype; existing creature atlas art is reused. Neither mode has full 3D animation, free movement or multi-target tactical control. Ability effects are functional but have minimal visual feedback. Rank 0 squads use tactical commands; active and ultimate abilities require ranks 1 and 2.

## Still not implemented
Creature XP gain/level progression, complete transformation presentation, larger pack pools/batch opening, multiple copies of the same species, Combat Protocol inventory, full offline return summary, Arena boss encounters and physical Android/weak-PC QA.

## Project rules
Read README, AGENTS, MASTER_PROMPT_RU and all documents listed in AGENTS before editing. The first screen must remain Arena-first; do not restore an idle-income dashboard as the game's main identity. Keep both modes on the shared creature/collection model. Do not generate art without an explicit request. Prefer lightweight DOM/CSS and local assets.

## Local run
\`\`\`bash
npm install
npm run verify
python -m http.server 8000 --directory site
\`\`\`
Open http://localhost:8000, not file://.
