# DECISIONS — Capsule Archive

## D-066 — Functional specimen rank advancement (2026-12-10)
Archive now provides a working rank-up action backed by collection-core. Rank 1 costs 10 Species Fragments and unlocks active ability metadata; rank 2 costs 25 and unlocks ultimate metadata. The UI displays lock state and fragment cost. Ability effects are not yet executed in combat, and XP/level progression remains a separate future task.

## D-065 — Shared creature catalog and specimen identity (2026-12-10)
Runtime schema v3 uses one canonical CreatureDefinition catalog (site/js/creature-data.js) and one collection domain (site/js/collection-core.js). Squad slots store stable specimen instance IDs; Expedition derives species combat profiles from the shared catalog. A duplicate feeds the bonded specimen 5 fragments. This replaces parallel owned counters and species-ID squad storage. Rank 1/2 unlock active/ultimate ability metadata. MVP deliberately bonds one specimen per species until multiple copies prove useful. This is a data foundation, not a claim that Arena abilities are implemented.

## D-060 — Corrected product identity (2026-12-09)
Capsule Archive combines Bakugan Dimensions and Booster Pack Heroes. Bakugan Dimensions defines creature collection, transformation, team-building and direct battles. Booster Pack Heroes defines boosters, incremental economy, automatic waves, Mastery, bosses, chapters and automation. Supersedes older incremental-first descriptions.

## D-061 — Two linked battle modes
Recommended: Arena/Direct Battles and Expedition/Auto Defense in one game. Both share collection, creature definitions, base stats, abilities, ranks and meta progression. Arena control model must be validated by prototype. Not implemented yet.

## D-062 — Collection and combat are the emotional center
Do not make an idle dashboard the primary identity. Foreground booster opening, transformation, creature inspection, team building and battles.

## D-063 — Current 0.4.1 engine is Expedition prototype
Keep deterministic aggregate simulator as foundation for auto-waves/offline progress. It is not the final battle system and does not satisfy Arena.

## D-064 — MVP discipline
First integrated slice: booster reveal → collection → squad → Arena battle → reward/development → Expedition → offline summary. No PvP, MMO or prestige until proven.

## Historical D-050–D-052
Remain valid only for current Expedition prototype: deterministic battle resolution, boss gates and chapter milestones. They do not override D-060–D-063.
