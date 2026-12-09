# Automatic Battle Specification

**Status:** first deterministic combat slice, prototype balance values.  
**Source of truth:** `site/js/battle-core.js`.

## Design contract

Combat is an automatic progression engine. The squad attacks and survives without manual input. The player improves outcomes through squad composition, style and incremental research. The battlefield UI only displays the simulator's state.

## Squad roles

| Creature | Role | Combat identity |
|---|---|---|
| Aetherfox | Scout | High attack speed, low durability |
| Mossling | Support | Lower damage, passive healing |
| Basaltide | Guardian | High health and damage mitigation |
| Emberhorn | Bruiser | Balanced damage and health |
| Noctyra | Controller | Damage plus enemy pressure reduction |
| Solwyrm | Striker | High direct damage |

The initial three-member team is Aetherfox / Mossling / Basaltide. A squad may contain up to three distinct owned species.

## Battle calculation

- Every wave has deterministic HP and damage values.
- Enemy HP grows by 6.5% per wave; enemy damage grows by 3.5%.
- Every fifth non-boss wave is an elite encounter.
- Boss gates are waves 10, 25 and 45.
- A fight's duration is based on the incremental wave duration, squad base DPS and the enemy's encounter multiplier.
- Incoming damage is reduced by guardian mitigation, formation style and control effects.
- Mossling adds healing over the duration of a fight.
- A wave pays Credits and Mastery only after the squad survives and completes the encounter.
- Elite rewards are multiplied by 1.35; boss rewards by 2.
- Combat Power shortens wave duration once. Its effect is not also multiplied into squad base DPS.

## Styles

- **Rush:** increased attack, reduced mitigation.
- **Guard:** reduced attack, stronger mitigation.
- **Control:** moderate attack, reduced incoming enemy pressure.
- **Combo:** attack bonus when three different roles are present.

## Boss gates and failure

A boss is a progression gate, not a reflex test. If the squad cannot survive its full encounter, the simulator stops at that wave. Rewards from earlier completed waves remain. The player can change the squad or buy Combat Power, then the simulator retries automatically. A boss victory unlocks the next chapter.

Current gates:
- Wave 10: defeats the Archive Warden and unlocks chapter 2.
- Wave 25: unlocks chapter 3.
- Wave 45: unlocks chapter 4.

The wave and chapter counters are persisted in schema v2. Older v2 saves receive safe default battle metadata during migration; collection and incremental progress are retained.

## Active and offline simulation

Active and offline progress call the same `simulateBattleProgress` function. Offline progress is capped at eight hours and stops at an encounter the squad cannot clear. A failed boss does not generate rewards or advance the wave.

## Balance lab

Run:

```bash
npm run balance
```

The deterministic lab compares 5/15/30/60-minute active sessions, 1/4/8-hour offline returns, and three upgrade purchase strategies over a 60-minute session (combat-first, economy-first and balanced). The initial values are scaffolding, not approved final balance. Use the results to identify walls and pacing problems before changing content volume.

## Known limitations

- No persistent individual creature HP or turn-by-turn combat log yet; encounter resolution uses deterministic aggregate squad stats.
- Enemy presentation currently uses a shared visual placeholder, while names and combat stats come from the simulator.
- Combat Protocols, enemy abilities, multi-phase bosses and chapter-specific arenas are not implemented.
- No browser, Android or low-end-device performance QA has been completed for this slice.

## First balance-lab observation (prototype, 2026-12-09)

The first deterministic run used the starter squad Aetherfox / Mossling / Basaltide in Rush style:

| Scenario | Wave | Bosses cleared | Result |
|---|---:|---:|---|
| Active 5 min, no purchases | 11 | 1 | Reaches chapter 2 |
| Active 15 min, no purchases | 22 | 1 | Approaches second boss |
| Active 30 min, no purchases | 25 | 1 | Stops at wave-25 boss |
| Offline 1 / 4 / 8 hours, no purchases | 25 | 1 | All stop at the same boss decision boundary |
| Active 60 min, combat-first upgrades | 45 | 2 | Reaches wave-45 boss |
| Active 60 min, balanced upgrades (one purchase per branch per minute) | 45 | 2 | Reaches wave-45 boss |
| Active 60 min, economy-first upgrades | 25 | 1 | Combat investment is insufficient to pass wave 25 |

Interpretation:
- The first boss arrives early enough to make chapter 2 visible in a short session.
- The second boss is a real decision boundary; offline time does not silently bypass it.
- Upgrade order currently has a large effect. Combat-first and balanced reach the wave-45 boss; economy-first remains at wave 25. Combat investment is currently a key progression requirement, but a pure economy path is too weak. The next balance pass should reduce the penalty for early economy investment without removing combat choices.
- These are engine outputs, not player-tested pacing or approved final values.
