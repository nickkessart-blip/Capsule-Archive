# Game Bible — Capsule Archive

## High concept

Capsule Archive is an original **incremental creature-collection game** with an auto-battler defense loop. The player collects transforming creature figures, builds a three-creature squad, opens chapter-specific boosters, improves automatic combat and steadily unlocks new regions, pack pools and systems. The world and player identity are framed through a compact archive hub.

This is not a conventional tower-defense game that happens to have upgrades. Incremental growth, collection, automation and long-term progression define the experience.

## Design foundation and hierarchy

### Main genre: incremental / idle progression
The game must generate combat progress and resources automatically. The player's choices improve production, combat efficiency, pack access, team synergy and automation. Offline progress is a core feature, not a late bonus.

### Booster Pack Heroes — primary gameplay reference
Use its incremental structure: open packs with distinct pools, discover heroes/abilities, let the squad fight escalating hordes automatically, earn Mastery, improve the collection and beat chapter bosses to unlock new content. Our equivalent uses original transforming creatures, Combat Protocols and the Archive Beacon.

### Bakugan Dimensions — world and collection reference
Use its player identity, avatar, hub, creature collection, three-member squad, stats/roles, creature progression and chapter/world framing. This structure supports the incremental engine; it must not turn the MVP into an MMO or a manually navigated world that slows core actions.

## Product pillars

1. **Growth without chores.** Combat, rewards and routine collection progress automatically.
2. **Meaningful optimization.** Squad composition, creature roles, pack choices and upgrade order change growth rates and combat outcomes.
3. **A rewarding collection.** Every creature has a distinct dormant collectible form and a physical transformation into its active figure.
4. **Compounding progression.** Credits, Mastery, species growth, automation and chapters create several connected time horizons.
5. **A world with identity.** The Archivist and archive hub give the game a place and personality, while keeping all core actions one tap away.
6. **A respectful idle loop.** Offline simulation is predictable and bounded; no mandatory click spam, forced timers or pressure notifications.

## Core loop

Automatic squad combat → Credits and wave milestones → buy boosters and upgrades → reveal creatures/Combat Protocols → improve the squad and production → reach a chapter boss → unlock a new pack pool and progression layer → automate more of the routine → continue growing.

On return after absence, the game simulates the same progression rules within the offline cap and presents a reward summary.

## Main systems

### Archivist and hub
A compact 2D archive hub displays the player's identity and gives direct access to the Archive, Pack Terminal, Training and Chapter Gate. A visible avatar and animated stations carry the Dimensions feeling. The first version does not require the player to walk between stations.

### Creature collection
A species is a content definition. An owned specimen is a persistent record with a unique ID, level, experience, rank, fragments, stats, role, abilities and acquisition history. Each species has dormant, opening and active visual states.

### Team and auto-battle
The player selects three creatures. Combat and default abilities execute automatically. Team composition and upgrade choices determine output. Optional active commands can improve a run but are not required for baseline progress.

### Boosters and Combat Protocols
Each chapter has a different weighted pack pool. Opening a booster can add a new creature or a Combat Protocol. First discoveries persist; duplicates produce species/protocol fragments. Automation for batch opening is unlocked later with spending rules.

### Incremental economy
Credits come from automatic combat and are spent on packs and early upgrades. Mastery comes from wave milestones and bosses and is spent on permanent research/automation. Species Fragments improve their source creature. Costs and rewards scale together and are validated in a balance simulator.

### Offline and automation
The same progression model runs while the game is closed, up to an initial eight-hour cap. Automatic battle and routine rewards exist from the start; more advanced batch actions and upgrade purchasing unlock as progression rewards.

### Chapters and long-term progression
Waves build toward a chapter boss. Defeating it unlocks the next region and booster pool. Optional prestige/Archive Recalibration is a later meta layer, not a requirement for the first chapter.

## Combat identity

Combat is a visually readable auto-battler / idle-defense system. The squad attacks and advances waves on its own. The player is a strategist and optimizer, not a full-time operator. There is no twitch aiming, compulsory manual ability spam or need to keep the battle tab open.

## Initial content target

The long-term starter target remains 15 original species across Wild Nature and Ancient Forces. The first playable vertical slice uses three starter creatures, two enemy archetypes, one boss, one pack pool and three upgrade directions. Expand content only after the economy and offline progression are stable.

## Technical constraints

- Original IP only.
- Browser-first, offline-capable and single-player.
- Lightweight 2D/pseudo-3D presentation; no runtime 3D.
- Pure deterministic domain simulation independent from the renderer.
- No PvP, trade, backend accounts, paid random packs, advertising, clans or social MMO systems in MVP.
- Keep the interface responsive and effects readable on low-end hardware.
- The deployed 0.1.1 screens are legacy scaffolding, not the final product.
