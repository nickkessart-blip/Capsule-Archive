# Capsule Archive — core gameplay loop

## The complete loop
1. **Return to the hub.** The Archivist appears in a compact navigable 2D location. The player can visit the Archive, Pack Terminal, Training Station and Chapter Gate.
2. **Prepare.** Choose the next frontier chapter, select three owned creatures, assign one to each defense lane, and equip available Combat Protocols.
3. **Enter the defense zone.** The Archive Beacon is the objective. Enemies approach along three readable lanes.
4. **Defend.** Creatures use autonomous basic attacks according to their role and stats. The player chooses a priority lane, repositions during breaks and triggers equipped protocols.
5. **Open packs.** Between waves, spend Battle Credits earned during the run on chapter-specific boosters. Each pack reveals a creature or protocol from its own pool.
6. **Grow the archive.** A first-time creature or protocol discovery is saved permanently. Duplicates become fragments or Mastery. A newly recruited creature can be placed in reserve and swapped into the squad during an intermission.
7. **Earn Mastery.** Surviving waves, defeating elites and damaging the boss award Mastery. Between runs, spend it on lasting improvements to the Archivist, creatures and protocols.
8. **Challenge the boss.** The chapter boss is the final gate. Defeating it unlocks the next region and booster pool.
9. **Return with consequences.** Show the reward breakdown, collection discoveries, squad growth, Mastery spend options and newly unlocked hub route.
10. **Repeat with a new plan.** New creatures, protocols, upgrades and pack pools change the next attempt.

## The short-session loop
A single run should be readable and finish in a few minutes during the first prototype. It needs a visible beginning, wave escalation, at least one pack decision, one upgrade decision and a boss/result state. Longer chapters and endless modes are later extensions.

## Sources and sinks

| Resource | Main source | Main use |
|---|---|---|
| Battle Credits | Enemy defeats, wave clears, chapter events | Purchase packs during the current run |
| Mastery | Survival, elite enemies, boss damage/clear | Permanent upgrades for Archivist, creatures and protocols |
| Species fragments | Duplicate creature pulls and repeat challenges | Creature-specific upgrades or later overflow conversion |
| Protocol fragments | Duplicate protocol pulls | Protocol-specific upgrades |
| Chapter access | Boss clear and chapter objectives | Unlock next frontier and pack pools |

Avoid currencies that have no distinct purpose. Do not make the player choose between five nearly identical upgrade materials.

## Loss and retention rules
- First-time discoveries are permanent even when a run ends in defeat.
- Mastery and Battle Credits must have explicit loss/retention rules before balancing; the vertical slice should retain a predictable fraction of Mastery.
- A defeated run should provide a meaningful recap and a clear next improvement, not a blank failure screen.
- Do not use passive offline rewards to replace the core session loop. Offline accrual is an optional later convenience, never the main progression system.

## Non-goals
No fully automatic expedition timer, no idle battle report masquerading as gameplay, no PvP, no trade, no social MMO and no paid randomized rewards in the MVP.
