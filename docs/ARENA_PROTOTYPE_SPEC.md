# ARENA PROTOTYPE SPEC — Runtime 0.6.1

## Purpose
Prove that the same collectible specimens used in Expedition can create an engaging active battle without complex 3D/action controls.

## Control model: semi-auto pilot
- Basic attacks are automatic and use CreatureDefinition attack/speed values.
- Player timing is expressed through Focus and Guard commands with cooldowns.
- Active/ultimate abilities are manual and unlocked by instance rank.
- This remains a prototype choice for mobile/low-end feasibility, not a final locked design. Test player agency before adding direct movement.

## Encounter
Training opponent: Разоритель (Нарушитель границы), 360 HP, 14 base attack, 2.25-second attack interval. Player uses the current saved squad IDs. Encounter stats are resolved from the shared collection and creature definitions.

## Presentation
- Arena stage shows the three actual squad creatures facing the Rift opponent.
- Basic attacks, ability use, incoming hits and enemy counterattacks trigger short low-cost CSS motion/brightness feedback.
- HP, role labels, enemy intent and action results remain visible around the stage.
- Creature reveal explicitly labels sealed and active forms and applies the creature's own color palette.
- These are lightweight presentation effects, not skeletal animations or 3D movement.

## Roles and commands
Guardian is preferred frontline target and applies personal mitigation. Support periodically heals the most injured living ally. Offensive roles attack; Controller/Bruiser abilities delay the next enemy strike.
Focus: +35% basic attack damage for 4s / 11s cooldown.
Guard: reduces incoming damage while active for 3.5s / 14s cooldown.
Styles Rush/Guard/Control/Combo affect damage, defense or enemy tempo.

## Rewards
Training victory: 75 Credits + 8 Mastery, once per saved encounter. Defeat gives no reward. Arena pauses outside its screen and does not simulate offline.

## Known prototype limits
One enemy; no movement, target selection, multi-enemy formations, boss, PvP, co-op or equipment. The enemy remains a CSS silhouette; no creature-specific 3D animation or real-time physics. Starting rank-0 squads have no active specimen abilities until they earn fragments and rank up. Arena session snapshots persist locally but are not cloud-synced.

## Validation checklist
Desktop and Android: start/reload/resume; time Focus and Guard; inspect fighter attack/hit pulses; verify Guardian/Support behavior; claim victory once; validate mobile layout; compare combat duration and readability.
