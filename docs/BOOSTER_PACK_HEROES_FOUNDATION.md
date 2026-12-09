# Booster Pack Heroes — primary incremental gameplay reference

Booster Pack Heroes is the closest reference for Capsule Archive's **genre and main progression engine**. Its official developer/publisher page describes it as an incremental game and lists Auto-Battler, Incremental, Strategy and Tower Defense as genres. It describes chapter-specific booster pools, automatic defense against monster waves, Mastery upgrades and chapter bosses that unlock new packs and challenges.

Sources checked 2026-12-09:
- Official Funday Games page: https://www.fundaygames.dk/bph
- Official Funday Games itch.io page: https://funday-games.itch.io/booster-pack-heroes

## What we adapt

| Reference structure | Capsule Archive adaptation |
|---|---|
| Incremental loop built around packs and combat growth | Automatic wave progression produces resources and unlock milestones |
| Different booster packs contain different hero/spell pools | Chapter-specific packs contain original creatures and Combat Protocols |
| Heroes defend a tower from escalating hordes | Original creatures automatically defend the Archive Beacon |
| Surviving waves earns Mastery | Wave milestones and bosses award persistent Mastery |
| Mastery upgrades heroes/spells | Mastery powers permanent research, creature progression and automation |
| Chapter boss unlocks more packs and challenges | Boss clears open new regions, creature/protocol pools and systems |
| Each run feeds future power | Collection, fragments, upgrades and automation persist across sessions |

## Adaptation priorities

1. Keep the incremental/auto-battler nature. Do not turn the defense loop into a manual action game.
2. Keep opening distinct booster pools meaningful: pack contents create strategic variety and collection goals.
3. Make squad strength and upgrade choices visibly accelerate wave progress.
4. Reward both immediate play and bounded offline progression.
5. Use bosses as milestone gates that reveal the next set of systems.
6. Preserve discoveries and long-term investment when a run stalls or fails.

## Original Capsule Archive systems

- **Archive Beacon:** original central defense objective and visual anchor.
- **Combat Protocols:** original abilities/tools with passive or triggered effects.
- **Mastery:** persistent research currency earned from waves and chapter milestones.
- **Species Fragments:** duplicate-conversion resource for creature-specific ranks.
- **Archive Recalibration:** possible future prestige layer, to be tested only after multiple chapters.

## What not to copy

Do not reproduce Booster Pack Heroes' pixel art, tower, hero designs, named cards, relics, spells, UI, text, chapter names, upgrade trees, numbers, sounds or code. Our own creatures, booster packaging, world, symbols, economy and presentation must be original.

## MVP interpretation

One chapter with a repeatable automatic wave ladder, three starter creatures, two enemy archetypes, a boss milestone, one booster pool containing creatures and Protocols, three upgrade directions, permanent Mastery and bounded offline progress. The battlefield can animate while open, but the exact same deterministic progression must be calculated while the game is closed.
