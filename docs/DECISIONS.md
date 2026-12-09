# DECISIONS — Capsule Archive

## D-067 — Arena-first game interface and semi-auto combat pilot (2026-12-10)
The main landing screen is now Arena, not an idle-style income/research dashboard. Archive, Collection, Capsules, Squad and Expedition are separate screens. For the first combat proof, use semi-auto controls: creatures auto-attack; the player times Focus/Guard commands and rank-unlocked abilities. This was chosen for tactical involvement, mobile readability and low technical cost. The decision remains provisional until phone/desktop playtest; direct control can be revisited if player input feels too weak.

Arena 0.6.0 implements one training opponent, Guardian frontline, Support healing, ability effects and a one-time per-session reward of 75 Credits + 8 Mastery. It is not a complete Arena mode: no movement, target selection, multiple enemy formations, bosses, PvP or offline simulation. The active encounter is not persisted between reloads.

## D-066 — Functional specimen rank advancement (2026-12-10)
Archive provides a working rank-up action backed by collection-core. Rank 1 costs 10 Species Fragments and unlocks active ability metadata; rank 2 costs 25 and unlocks ultimate metadata. The UI displays lock state and fragment cost. Ability effects are implemented for the Arena pilot; XP/level progression remains a future task.

## D-065 — Shared creature catalog and specimen identity (2026-12-10)
Runtime schema v3 uses one canonical CreatureDefinition catalog (site/js/creature-data.js) and one collection domain (site/js/collection-core.js). Squad slots store stable specimen instance IDs; Expedition and Arena derive combat profiles from the shared catalog. A duplicate feeds the bonded specimen 5 fragments. This replaces parallel owned counters and species-ID squad storage. MVP deliberately bonds one specimen per species until multiple copies prove useful.

## D-060 — Corrected product identity (2026-12-09)
Capsule Archive combines Bakugan Dimensions and Booster Pack Heroes. Bakugan Dimensions defines creature collection, transformation, team-building and direct battles. Booster Pack Heroes defines boosters, incremental economy, automatic waves, Mastery, bosses, chapters and automation.

## D-061 — Two linked battle modes
Arena/Direct Battles and Expedition/Auto Defense share collection, creature definitions, base stats, abilities, ranks and meta progression.

## D-062 — Collection and combat are the emotional center
Do not make an idle dashboard the primary identity. Foreground booster opening, transformation, creature inspection, team building and battles.

## D-063 — Current 0.4.1 engine is Expedition prototype
Keep deterministic aggregate simulator as foundation for auto-waves/offline progress. It is not the final battle system and does not satisfy Arena.

## D-064 — MVP discipline
First integrated slice: booster reveal → collection → squad → Arena battle → reward/development → Expedition → offline summary. No PvP, MMO or prestige until proven.

## Historical D-050–D-052
Remain valid only for the Expedition prototype.
