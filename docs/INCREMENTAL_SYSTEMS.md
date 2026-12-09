# Incremental Systems — Capsule Archive

**Priority:** canonical. This document defines the game's genre contract and progression architecture.

## 1. Product rule

Capsule Archive is an **incremental creature-collection game first**. It must keep progressing without requiring constant clicks, twitch input or repeated manual battles. The player's main job is to make decisions that improve, redirect and automate growth.

Booster Pack Heroes is the closest reference for the incremental engine: booster pools, automatic/auto-battler combat, escalating waves, Mastery upgrades and chapter bosses. Bakugan Dimensions supplies the player identity, creature collection, squad and world/RPG framing. The game must not drift into a conventional active tower-defense game.

## 2. Four connected time scales

### Immediate loop — seconds to minutes
Automatic combat advances waves and generates Credits. The player spends Credits, chooses upgrades, opens a booster, inspects a new creature and changes the squad. The reveal is a reward moment, not a required repetitive click.

### Session loop — minutes to an hour
The player optimizes the squad, pack pool and upgrade order, reaches a new wave milestone, earns Mastery, unlocks new abilities and pushes toward a chapter boss. There must always be a visible next purchase or milestone.

### Long-term loop — hours to days
New chapters unlock distinct pack pools, creatures, protocols, upgrade branches and automation options. Collection completion and species-specific growth provide additional goals beyond raw combat power.

### Meta loop — later progression
An optional Archive Recalibration / prestige layer may reset selected short-term progress in exchange for a persistent resource and new mechanics. It is not required in the first playable chapter. Prestige must change the next run's options, not merely repeat the same climb with a tiny multiplier.

## 3. Resource model

Keep the initial economy to three understandable progression resources:

| Resource | Source | Main sinks | Persistence |
|---|---|---|---|
| **Credits** | Automatic combat, enemy waves and chapter rewards | Booster packs and early economy/combat upgrades | Persistent |
| **Mastery** | Wave milestones, elites and bosses | Permanent research, advanced upgrades and automation unlocks | Persistent |
| **Species Fragments** | Duplicate creature pulls and repeat species goals | Rank/ability improvements for that species | Persistent |

Do not add a premium currency or real-money random packs. A fourth prestige resource may be introduced only with the later reset system. Avoid multiple currencies that perform the same job.

## 4. Automatic combat is the production engine

- The squad fights automatically. Basic attacks and default abilities do not require manual input.
- The player chooses three creatures, their roles/synergies, protocols and upgrade priorities.
- Wave progress is calculated by the domain simulation. The battlefield scene visualizes that progress; it does not own or invent the economy. The current deterministic squad/enemy model and boss gates are specified in `AUTO_BATTLE_SPEC.md`.
- Optional active commands may accelerate or optimize a fight, but the game must remain viable when the player does not touch the battle screen.
- Chapter bosses are progression gates. A boss may require more power or a better team, but must never become a reflex/twitch skill check.
- Defeat should preserve earned long-term progress and clearly show what upgrade or team change would help next time.

## 5. Packs and collection

- Every chapter has a distinct pack pool and visible reward categories/odds.
- A pack contains a creature or a Combat Protocol in the first implementation.
- First discoveries are permanent. Duplicates become Species Fragments.
- The first manual opening should showcase the transformation. Repeated openings must be quick and skippable.
- Automatic pack opening is a later automation unlock. It must have a selected pack, spending limit, stop conditions and a preview of its rules.
- The player must never be forced to open packs one at a time forever if the game later offers batch/auto opening.

## 6. Upgrade economy and compounding

Three starter upgrade directions must have different effects:
1. **Combat Power:** shortens the time needed to clear a wave / improves squad output.
2. **Credit Yield:** increases Credits earned from successful waves.
3. **Mastery Research:** increases Mastery rewards or unlocks permanent research.

Upgrade prices grow exponentially by level. Rewards and enemy difficulty also scale; avoid both runaway infinite growth and hard time walls. Each purchase should have a visible effect and a measurable time-to-next-upgrade impact.

Initial numeric prototypes use simple JavaScript Numbers and compact notation. Simulate far enough ahead to detect precision loss and overflow. If the planned economy exceeds safe numeric precision, add a decimal/big-number representation before expanding content; do not silently accept broken rounding.

## 7. Automation is progression

The core battle loop is automated from the beginning. Additional automation is earned gradually:
- **Start:** automatic basic attacks, wave progression and reward collection.
- **Early unlocks:** repeat the current chapter, batch-open a selected pack, or claim routine results automatically.
- **Mid progression:** purchase selected upgrades automatically under player-defined rules and budgets.
- **Later progression:** auto-continue unlocked chapters or use saved formation/pack presets.

Automation must be optional and configurable. It should remove repetitive chores, not remove meaningful decisions or conceal spending.

## 8. Offline progress is a first-class system

- Offline time uses the same deterministic progression rules as active time; it is not a separate coin-only bonus.
- Initial offline cap: **8 hours**. Later research/upgrades may increase the cap.
- Returning players receive a clear summary: time credited, waves advanced, Credits, Mastery, discoveries (when safely determinable), and the reason progression stopped.
- Clock rollback grants no negative time and must not move the saved timestamp backwards.
- Offline simulation stops at a decision boundary that cannot be chosen safely without the player (for example, an unconfigured chapter transition or a pack choice). Explicit automation policies may later cross such boundaries.
- Save the simulation checkpoint transactionally to prevent double payment after reload.

## 9. Hub and Dimensions structure

The hub provides the player's identity and a home for the systems: Archive, Pack Terminal, Training, Chapter Gate and collection display. It must be atmospheric and recognizable, but core incremental actions remain one tap away. Do not require walking across a map to collect income, buy an upgrade or open a pack. Controllable avatar movement is optional polish after the incremental loop is proven.

## 10. Prestige boundaries

The first chapter and first progression layer do not require a reset. After the player has experienced multiple chapters and reached a meaningful growth wall, test an optional **Archive Recalibration**:
- reset only explicitly listed short-term chapter/run values;
- preserve first discoveries, core collection records and selected permanent upgrades;
- grant a new persistent resource such as Resonance;
- unlock at least one new mechanic, automation tier or progression branch;
- show the exact reset preview and expected gain before the player confirms.

No forced prestige, surprise wipe or repeated first-hour grind.

## 11. Balance and acceptance tests

A balance simulation must compare:
- active short sessions (5, 15 and 30 minutes);
- a longer session (60 minutes);
- offline returns (1, 4 and 8 hours);
- weak and strong squads;
- lucky and unlucky pack outcomes;
- players who buy combat upgrades versus economy/mastery upgrades.

Track time to first pack, first duplicate, first meaningful upgrade, first boss attempt, first chapter unlock, time-to-next-purchase, wave duration and offline/active reward ratio. Tune from simulation and playtests, not intuition alone.

**Acceptance rule:** a player can leave the game and still make bounded progress; returning offers a meaningful decision; every major system improves or redirects future growth.
