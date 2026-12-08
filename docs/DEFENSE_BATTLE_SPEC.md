# Defense Battle Spec — Archive Beacon

## Combat identity
A compact real-time, three-lane wave-defense mode. Enemies attempt to reach and damage the Archive Beacon. Three selected creatures defend the approach. Basic combat is automated so the game remains readable on desktop and mobile, but player decisions are required for success.

## Battlefield
- One small arena with three distinct approach lanes converging toward the Archive Beacon.
- The Beacon has visible health and a clear defeat state.
- Enemies spawn in authored wave groups and advance along lanes.
- Each allied creature has a defined lane assignment, target priority, attack range and role behavior.
- Keep the battlefield simple: limited active entities, readable silhouettes, short effects and clear damage feedback.

## Initial creature roles
The first playable roster should demonstrate three distinct tactical roles:
- **Guardian:** high durability, blocks or slows enemies in its lane.
- **Striker:** high damage against one target, weaker area coverage.
- **Controller:** lower direct damage, slows, interrupts or weakens a group.

Roles are behavior and trade-offs, not just different labels or flat power multipliers.

## Player agency
The player makes a small number of consequential decisions:
- prepare the three-creature squad and assign each creature to a lane before the run;
- choose the next pack pool and decide when to spend Battle Credits between waves;
- set the priority lane/target during a wave;
- trigger an equipped Combat Protocol at a chosen moment;
- replace a current defender with a reserve creature during an intermission;
- spend Mastery between runs on permanent upgrades.

No twitch aiming or constant clicking is required. Do not turn the battle into a passive power comparison.

## Wave structure
First vertical slice:
- five short regular waves;
- escalating count, health, speed or composition;
- two basic enemy archetypes with distinct behavior;
- one chapter boss with at least two readable attack patterns or phases;
- a clear intermission after every wave for pack/roster decisions;
- a victory state when the boss is defeated;
- a loss state when Beacon health reaches zero.

Numbers and timings remain tunable data, not hardcoded UI strings. The chapter must be finishable in a short session after the player understands the loop.

## Packs during a run
- The first chapter has one available booster pool containing creatures and Combat Protocols.
- Battle Credits are earned by defeating enemies and surviving waves.
- During intermissions, a player may buy a pack and reveal one result.
- First-time creatures become permanent collection entries and available reserves; duplicates become species fragments.
- Protocols become permanent archive abilities; duplicates become protocol fragments.
- Pack purchases must not pause or silently skip a wave. Reveal flow returns the player to the exact intermission state.
- A second pack pool is unlocked by the first chapter boss and is available in the next chapter.

## Mastery and upgrades
Mastery is a persistent progression resource:
- reward survival and boss engagement, not only final victories;
- spend it between runs in the Training Station;
- first upgrades improve one tactical dimension at a time (durability, attack behavior or protocol utility);
- unlocks should create new options rather than multiplying all stats without thought.

The vertical slice needs one small upgrade branch with three meaningful choices. Avoid a giant skill tree.

## Persistence and failure
- The game saves after a pack is claimed, after each wave/intermission and after the final result.
- New first-time discoveries persist even if the player loses the run.
- The first slice retains a predictable fraction of earned Mastery on defeat; exact fraction is a balance variable.
- Prevent double purchases, double claims and duplicated specimen IDs.
- The wave simulator must support a deterministic seed for regression tests.

## Explicit non-goals
No idle timer in place of combat, no endless mode until the chapter loop works, no multiplayer, no PvP, no real-time 3D, no heavy particle simulation and no large enemy count.
