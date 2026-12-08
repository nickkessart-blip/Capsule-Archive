# Game Bible — Capsule Archive

## High concept
Capsule Archive is an original, lightweight 2D browser creature-collection strategy RPG. The player is an **Archivist** who explores a compact frontier hub, discovers transforming creature figures, prepares a three-creature squad, and protects an Archive Beacon from escalating enemy waves. Booster packs supply new creatures and tactical protocols; survival earns Mastery; chapter bosses unlock new territories and pack pools.

The intended experience is a deliberate combination of two foundations, not a reskinned copy of either reference.

## Two design foundations

### 1. Bakugan Dimensions — the world and RPG framework
Borrow the relationship between:
- player identity and avatar;
- a navigable hub/world with meaningful locations;
- a persistent collection and inspection of individual creatures;
- a prepared team of three creatures;
- combat roles, stats, skills and tactical styles;
- growth of both player and creatures;
- battle results that feed back into the player's long-term identity and collection.

Translate this into a small, navigable 2D world and compact systems. Do not attempt to rebuild the original MMO or reproduce its proprietary IP.

### 2. Booster Pack Heroes — the gameplay and progression engine
Borrow the connected sequence:
- open packs with distinct pools of heroes and abilities;
- defend a central structure against increasingly dangerous waves;
- earn a progression resource from survival;
- improve units and abilities;
- defeat a chapter boss to unlock new packs, units and challenges;
- let each run make the next attempt stronger or more strategically flexible.

Our equivalent is an original Archive Beacon, original creature figures and original combat protocols. The pack, battle, collection and chapter systems must be one integrated loop.

## Product pillars
1. **A world to inhabit.** The player controls an Archivist avatar in a small functional hub, rather than only navigating tabs.
2. **A collection worth completing.** Every creature has identity, stats, role, a compact dormant figure and an authored opening transformation.
3. **A squad with decisions.** Three chosen creatures, their roles, lane assignments and tactical protocols determine the opening battle plan.
4. **A battle that asks for input.** Autonomous basic attacks keep the controls approachable, but the player makes decisions through pack choice, lane priority, repositioning and ability use.
5. **Progress that compounds.** Mastery, creature growth, discoveries and chapter unlocks persist and make future runs meaningfully different.
6. **A signature reveal.** Booster opening is a gameplay event with anticipation, physical release, transformation and a clear result.

## Core play loop
Explore hub → choose a frontier chapter → select three creatures and protocols → enter a three-lane defense arena → hold the Archive Beacon through waves → spend battle credits on chapter-specific packs during intermissions → reveal a creature or protocol → earn Mastery → improve the roster → fight the chapter boss → unlock the next chapter and pack pool → return to the hub.

The complete step-by-step flow is defined in `CORE_LOOP.md`.

## Main systems

### Archivist and hub
The avatar gives the player a persistent presence. The first hub is one compact 2D location with clear paths and interactable stations: Archive, Pack Terminal, Training, Chapter Gate and a route back to the defense arena. NPCs and environmental story details may be added when they support navigation or progression.

### Creature collection
A species is a design/data definition. A discovered specimen is a persistent owned record with its own ID, level, experience, rarity/variant and history. Each species needs readable dormant, intermediate and active art states.

### Team and preparation
The persistent battle squad contains three creatures. Each has a role, stats, combat behavior, one signature ability and a preferred tactical use. Before a chapter attempt, the player selects the squad and assigns each member to one of three defense lanes.

### Packs and combat protocols
Chapter-specific boosters contain original creatures and tactical protocols. They are opened during combat intermissions using earned battle credits. First-time discoveries become permanent collection entries; duplicates grant species fragments or Mastery. Protocols become persistent abilities that can be equipped and triggered during later runs.

### Wave defense
Enemies advance through three approach lanes toward the Archive Beacon. The three selected creatures act as autonomous defenders. The player chooses lane priority, can reposition a defender during intermissions, and uses equipped protocols at deliberate moments. The Beacon has health and can be damaged; this is a real defense objective, not a timed animation or a total-power threshold.

### Mastery and chapters
Survival and boss progress award Mastery. Mastery improves the Archivist, creatures and protocols. Defeating a chapter boss unlocks the next frontier, a new pack pool and new challenges. A failed run preserves first-time collection discoveries and a fair portion of earned progress.

## Combat identity
Combat is a compact real-time lane-defense game with auto-attacking allies and limited, meaningful player inputs. It is not hands-off idle combat and not a high-APM action game. The player wins through squad composition, lane assignment, pack choices, tactical protocol use and upgrades.

## MVP content target
The long-term starter goal is 15 original species across two series. The first new-direction vertical slice uses only three fully readable starter creatures, a small enemy set, one boss, one pack pool and one short chapter. Expand the roster only after the full hub → pack → defense → boss → return loop is proven.

## Technical/product constraints
- Original IP only.
- Browser-first, offline-capable and single-player.
- Lightweight 2D/pseudo-3D presentation; no real-time 3D runtime.
- No PvP, trade, backend accounts, paid random packs, ads, clans or social MMO services in MVP.
- Keep the interface responsive and effects readable on low-end hardware.
- The existing 0.1.1 tab-based prototype is legacy scaffolding, not the final experience.
