# MVP Scope — new direction

## Goal
Prove one complete, enjoyable loop that visibly combines the Dimensions world/RPG structure with the Booster Pack Heroes pack-and-wave-defense structure.

## First playable vertical slice

### World
- One compact navigable 2D hub.
- A controllable Archivist avatar.
- Four functional interaction points: Archive, Pack Terminal, Training Station and Chapter Gate.
- A visible route from hub to the first defense arena.
- Keyboard/mouse input and basic mobile touch input.

### Collection and packs
- Three production-readable starter creatures with dormant, opening and active states.
- One chapter-specific booster pool containing creature and Combat Protocol rewards.
- One seeded pull per pack; transparent odds and pending-reward recovery.
- Permanent collection/specimen records and duplicate fragments.
- A reserve list for discovered creatures not in the active squad.

### Defense battle
- One arena with three approach lanes and an Archive Beacon health objective.
- Three active creature slots, one assigned to each lane.
- Two regular enemy archetypes and one chapter boss.
- Five short waves followed by the boss.
- Autonomous basic attacks plus lane-priority commands and at least one player-triggered Combat Protocol.
- Intermissions where the player can open a pack and swap a reserve defender.
- Battle Credits to buy packs and persistent Mastery for long-term upgrades.

### Progression and persistence
- One Training Station upgrade branch with three meaningful upgrades.
- One boss-clear reward that unlocks a second pack pool and the next chapter gate.
- Local save schema v2 with a migration from the current v1 prototype.
- Export/import and recovery from invalid saves.
- A complete result screen that distinguishes battle rewards, new discoveries, duplicates, Mastery and unlocks.

## Deliberately deferred
- Full 15-species roster until the vertical slice proves the systems.
- More than one full chapter, extensive world maps, side quests and narrative campaign.
- PvP, online multiplayer, trading, accounts/backend/cloud saves, paid randomized packs, ads, clans, chat and leaderboards.
- Endless defense and competitive rankings.
- Large skill trees, gear inventory complexity and deep crafting.
- 3D models, 3D runtime, expensive shaders and high-count particle effects.
- Android/desktop wrappers before the Web version is stable.

## Acceptance criteria
1. The player can move through the hub and reach each required station.
2. The player can inspect creatures and prepare a three-creature squad.
3. A run starts with a deterministic seed and displays three readable lanes.
4. Enemies advance and can damage the Beacon; allied creatures can defeat them.
5. Player choices (lane priority, protocol use, pack purchase or reserve swap) affect the result.
6. At least one pack can be opened between waves without losing the run state.
7. A new creature/protocol is added to the permanent archive exactly once; a duplicate converts correctly.
8. The player can survive five waves and fight the boss; boss defeat unlocks the next pack pool.
9. Mastery upgrades persist across reloads.
10. Save migration from v1, export/import, unit tests and browser smoke tests pass.
11. Desktop and mobile layouts are visually inspected; no unsupported device-testing claims are made.

## Legacy prototype note
Version 0.1.1 remains a useful save/collection/reveal reference, but it does not satisfy this new MVP. It should not be expanded with more idle expeditions or cosmetic tabs.
