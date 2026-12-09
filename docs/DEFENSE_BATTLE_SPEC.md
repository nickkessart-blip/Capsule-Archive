# Defense Battle Spec — Archive Beacon Auto-Battler

## Combat identity

The battle is an **automatic incremental defense simulation**. The squad attacks and advances waves without constant player input. The player improves results through collection, squad composition, protocols, upgrade order and milestone decisions. The battle scene visualizes the same simulation used for offline progress.

This is not a reflex-based tower-defense game.

## Current prototype implementation\n\nThe first deterministic slice uses aggregate squad stats and a lightweight battlefield dashboard. The domain model is implemented in `site/js/battle-core.js`; it does not yet simulate individual lane movement, Beacon HP or per-creature turn events. Current formulas and wave/boss values are documented in `AUTO_BATTLE_SPEC.md`.\n\n## Battlefield presentation

- The Archive Beacon is the central objective and visual anchor.
- Up to three approach lanes make enemy escalation and creature roles easy to read.
- The three selected creatures automatically defend the lanes according to their roles and stats.
- Enemy movement, attacks, Beacon damage and effects are visualized while the game is open.
- When the game is closed, the simulation resolves the same elapsed progression using deterministic rules.

## Creature roles

Initial example roles:
- **Guardian:** improves Beacon survivability and reduces leaks.
- **Striker:** increases single-target damage and boss progress.
- **Controller:** slows/weakens groups and improves multi-enemy efficiency.

Roles are meaningful modifiers to the simulation, not merely labels or flat power multipliers.

## Player agency

Player decisions happen mainly between milestones:
- choose and upgrade the three-creature squad;
- decide which booster pool to buy from;
- select Combat Protocol synergies;
- choose the next permanent upgrade;
- configure automation rules and budgets as they unlock.

Optional active commands may accelerate a battle, but default auto-combat must remain viable. Do not require lane clicking, aiming, rapid ability activation or babysitting.

## Wave and boss structure

- A chapter contains a repeatable wave ladder with increasing enemy difficulty and rewards.
- A boss is a major milestone gate, not a manual skill test.
- The player can stall at a boss and improve the squad, upgrades or pack pool before another attempt.
- Boss clear unlocks the next chapter and its unique booster pool.
- Later chapters introduce new enemy traits, modifiers and progression mechanics rather than only larger health numbers.

All wave values are data-driven and deterministic. Keep the scene entity count low and use efficient event-based simulation for long offline intervals.

## Reward and progression boundaries

- Credits are produced by combat and used for packs/early upgrades.
- Mastery is awarded at wave milestones, elite encounters and boss events.
- Duplicates become species fragments.
- First-time discoveries persist immediately.
- A stalled/failed push retains earned long-term progress.
- The exact retention and boss formulas are balance variables validated by simulation.

## Persistence

Save at stable milestones: wave completion, purchase, pack result claim, upgrade spend and chapter unlock. Offline progress must be idempotent and must use the same domain rules as active progression.

## Explicit non-goals

No twitch combat, mandatory manual targeting, constant lane micromanagement, high-APM ability spam, PvP, multiplayer, live online services, real-time 3D or excessive particle effects.
