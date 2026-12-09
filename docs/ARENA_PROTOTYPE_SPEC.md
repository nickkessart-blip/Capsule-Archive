# ARENA PROTOTYPE SPEC — Runtime 0.6.0

## Purpose
Prove that the same collectible specimens used in Expedition can create an engaging active battle without requiring complex 3D/action controls.

## Control model: semi-auto pilot
- Basic attacks are automatic and use CreatureDefinition attack/speed values.
- Player timing is expressed through Focus and Guard commands with cooldowns.
- Active/ultimate abilities are manual and unlocked by instance rank.
- This is a prototype selection for mobile/low-end feasibility, not a final locked design. Test player agency before adding direct movement.

## Encounter
Training opponent: Разоритель (Нарушитель границы), 360 HP, 14 base attack, 2.25-second attack interval. Player uses the current saved squad IDs. Encounter stats are resolved from collection instances and creature-data.js, not hardcoded species tables.

## Roles
- Guardian is preferred frontline target and applies personal mitigation. Active creates a temporary team barrier.
- Support periodically heals the most injured living ally. Active/ultimate restore a portion of living squad HP.
- Scout/Striker/Bruiser attack; Bruiser delays the next enemy attack when using ability.
- Controller deals control damage and delays the next enemy attack.
- Active/ultimate damage is based on the fighter's shared attack stat; ability metadata/cooldowns come from CreatureDefinition.

## Commands
- Focus: +35% outgoing basic attack damage for 4 seconds; 11-second cooldown.
- Guard: reduces incoming damage while active; 3.5-second duration and 14-second cooldown.
- Style modifiers: Rush/Guard/Control/Combo affect attack, defense or enemy tempo. Combo rewards three distinct roles.

## Rewards
Training victory: 75 Credits + 8 Mastery. Reward can be claimed once in the encounter session. Defeat gives no reward. Arena does not accrue offline rewards.

## Current UI
Arena is the default screen. It shows enemy HP/intent/timer, team fighters and HP, tactical buttons, locked/unlocked abilities and result/reward. Other modes live on separate screens: Archive, Collection, Capsules, Squad, Expedition.

## Known prototype limits
One enemy; no movement, target selection, multi-enemy formations, boss, Arena persistence, multiplayer, equipment/protocols or full attack VFX. Current enemy is a lightweight CSS figure. Arena session is held in memory only; refresh discards a pending victory before it is claimed. Do not conceal this limitation.

## Validation checklist
Desktop and Android: start, time Focus, time Guard, receive enemy attacks, verify Guardian targeting, Support healing, unlocked skill cooldowns, victory reward once, roster changes and no UI overflow. Record time-to-win and device performance.
