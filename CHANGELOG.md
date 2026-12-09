# Changelog

## 0.5.2 — Functional specimen rank-up — 2026-12-10
- Added a working rank-up action to the Archive specimen detail using the shared collection domain.
- The detail card shows instance level/XP/fragments/duplicate history and each ability's unlock state.
- Rank 1 spends 10 fragments and unlocks active metadata; rank 2 spends 25 and unlocks ultimate metadata.
- Added regression coverage for the second rank and ultimate unlock.
- XP gain/level progression and Arena ability execution remain unimplemented.

## 0.5.1 — Seeded capsule opening — 2026-12-10
- Added a reproducible 32-bit seeded random stream for pack rarity and species selection.
- Centralized pack opening into one domain transaction: validate pool, preserve pending pull, charge Credits once and save the seed/result before reveal.
- Reopening a pending capsule resumes the exact same result; a second pack cannot be charged until the pending result is claimed.
- Save validation accepts old pending pulls without a seed and validates seed values when present.
- Added regression coverage for seeded replay, seed bounds, one-time spending, pending reveal persistence and insufficient funds.
- Functional reveal animation and final pack UX remain prototype-level.

## 0.5.0 — Shared creature and specimen foundation — 2026-12-10
- Added one canonical creature definition catalog for identity, rarity, role, base combat stats, three ability slots, transformation stages and atlas references.
- Added persistent CreatureInstance records with stable IDs, level/XP/rank, fragments, duplicate history, acquisition metadata and unlocked abilities.
- Squad slots now reference specimen instance IDs; Expedition resolves those IDs via the shared creature catalog.
- Duplicate pulls feed fragments into the bonded specimen; rank-up unlocks active and ultimate ability metadata.
- Migrated save schema v1/v2 to v3 while preserving Credits, Mastery, wave progress, battle state, team membership, pending pulls and legacy fragments.
- Updated mobile/offline service-worker cache and CI syntax checks for the new domain modules.
- This is a data/collection milestone, not a finished booster reveal or Arena implementation.

## 0.5.0-design-correction — 2026-12-09
- Corrected product direction to explicit Bakugan Dimensions + Booster Pack Heroes hybrid.
- Bakugan Dimensions defines creature collection, transformations, team-building and direct battles, not only hub/RPG framing.
- Booster Pack Heroes defines boosters, incremental economy, auto-waves, Mastery, bosses, chapters and automation.
- Recommended two linked modes: Arena/Direct Battles and Expedition/Auto Defense, sharing creature data and progression.
- Added GAMEPLAY_VISION.md and BATTLE_MODES_SPEC.md.
- No runtime code changed in this documentation milestone.

## 0.4.1 — existing runtime milestone
- Schema v2, deterministic aggregate auto-battle, boss gates, active/offline parity, 8-hour cap and balance lab.
- Historical successful Actions run 48195196278 predates the 0.5.0 runtime commit.
