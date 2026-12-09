# Changelog\n\n## 0.6.1 — Creature battle staging and Expedition defence field — 2026-12-10\n- Arena battlefield now stages all three saved squad creatures opposite the Rift opponent.\n- Added low-cost attack, ability and hit feedback pulses for creatures and enemy.\n- Expedition now visualizes the defending squad, Archive Tower and current wave threat (regular, elite or boss) while continuing to use the deterministic aggregate simulator.\n- Capsule reveal labels the sealed and active creature forms and uses its species color palette.\n- Updated battle specs to distinguish visual enemy markers from independently simulated enemies.\n- Added regression checks for combat feedback state and visual UI contracts.\n

## 0.6.0 — Arena-first interface and semi-auto combat pilot — 2026-12-10
- Replaced the legacy idle-style hub as the landing screen with an Arena-first game layout.
- Added separate Archive, Collection, Capsules, Squad and Expedition screens with responsive desktop/mobile navigation.
- Added arena-core.js: shared CreatureInstance squad, automatic basic attacks, enemy counterattacks, Guardian frontline, Support healing, Focus/Guard tactical commands and rank-gated role abilities.
- Added a one-enemy training encounter and one-time 75 Credits + 8 Mastery victory reward.
- Connected existing squad styles to Arena combat modifiers.
- Added Arena domain tests and CI checks; bumped service-worker cache to v04.
- This is a combat/UI proof. There is one training enemy, no movement/target selection/multi-enemy formations, no saved in-progress Arena session and no mobile device playtest yet.

## 0.5.2 — Functional specimen rank-up — 2026-12-10
- Added a working rank-up action to the Archive specimen detail using the shared collection domain.
- The detail card shows instance level/XP/fragments/duplicate history and each ability's unlock state.
- Rank 1 spends 10 fragments and unlocks active metadata; rank 2 spends 25 and unlocks ultimate metadata.
- Added regression coverage for the second rank and ultimate unlock.
- XP gain/level progression remained unimplemented at that milestone.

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

## 0.4.1 — Expedition foundation
- Schema v2, deterministic aggregate auto-battle, boss gates, active/offline parity, 8-hour cap and balance lab.
