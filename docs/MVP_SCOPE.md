# MVP Scope — Incremental-first vertical slice

## Goal

Prove a complete, enjoyable **incremental creature-collection loop** that combines Booster Pack Heroes' auto-battler progression with Dimensions' player identity, creature archive and RPG team structure.

## First playable vertical slice

### Hub and identity
- One compact archive hub screen with the Archivist identity/avatar and direct stations: Archive, Boosters, Training and Chapters.
- One-tap access to core actions. No mandatory avatar walking or map traversal in the first slice.

### Automatic progression
- Automatic squad combat and wave advancement from the beginning.
- One repeatable chapter wave ladder and one boss milestone.
- The open battle scene visualizes the same deterministic simulation used for offline calculations.
- A stalled squad retains rewards and can be improved for another push.

### Collection and packs
- Three distinct starter creatures with dormant, opening and active states.
- One chapter-specific booster pool containing creatures and Combat Protocols.
- Visible odds and one seeded reward per pack.
- Permanent discovery records, reserve roster and species fragments for duplicates.
- First reveal is presented as a signature transformation; repeat reveals are quick/skippable.

### Economy and upgrades
- Credits earned from automatic combat; spent on boosters and early upgrades.
- Mastery earned on wave milestones/bosses; spent on permanent research and automation.
- Three starter upgrade directions: Combat Power, Credit Yield and Mastery Research.
- Three-creature squad composition affects automatic combat output.
- One limited protocol set with passive effects or optional manual activation.

### Offline and automation
- Offline simulation uses the same rules as active progress.
- Initial offline cap: eight hours, with an explicit return summary.
- Automatic attacks and routine reward collection work from the start.
- At least one later automation unlock is demonstrated in the vertical slice only if it does not delay the core loop (for example, batch-opening the selected pack).

### Chapter progression
- Defeating the first boss unlocks a second pack pool and the next chapter gate.
- No forced prestige/reset in the first chapter.
- Local save, export/import and v1 → v2 migration preserve valid existing progress.

## Deferred
- Full 15-species roster until the incremental economy is proven.
- Multiple full chapters, large lore campaign and extensive hub exploration.
- Full prestige layer until at least two chapters and a meaningful growth wall have been tested.
- Complex automation policies and large upgrade trees.
- PvP, multiplayer, trading, backend/cloud accounts, paid randomized packs, ads, clans, chat and leaderboards.
- 3D runtime, expensive shaders and high-count particle effects.
- Android/desktop wrappers before stable Web play.

## Acceptance criteria
1. The player can earn Credits and advance waves without manually attacking or collecting rewards.
2. Time away advances the same simulation, within the configured cap.
3. Combat Power, Credit Yield and Mastery Research have distinct measurable effects.
4. Upgrade costs rise predictably and do not overflow the chosen number representation.
5. Booster pools produce deterministic, valid creature/protocol rewards.
6. New discoveries persist exactly once; duplicates convert to fragments.
7. Squad composition changes wave progress in a measurable way.
8. Boss milestones unlock new chapter/pack content.
9. Save migration, export/import, offline idempotency and recovery tests pass.
10. Desktop/mobile layouts and low-end performance are tested without unsupported claims.

## Legacy prototype note
The deployed 0.1.1 tab-based prototype is scaffolding only. Its eight-hour coin bonus is not an adequate offline system; the new version must simulate the same broader incremental progression as active play.
