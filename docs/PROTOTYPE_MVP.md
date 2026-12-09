# Legacy Prototype 0.1.1 — implementation reference

> **Important:** this document describes the previous tab-based prototype, not the canonical game. Current product direction is defined by `GAMEPLAY_VISION.md`, `GAME_BIBLE.md`, `BATTLE_MODES_SPEC.md`, `CORE_LOOP.md`, `MVP_SCOPE.md` and `MASTER_PROMPT_RU.md`.

The 0.1.1 app was a static HTML/CSS/JavaScript interaction prototype with profile/archive, temporary species, creature-only packs, CSS capsule opening, a three-member roster, simple fighting styles, a timer-driven expedition, LocalStorage, JSON export/import and a PWA shell.

It is historical scaffolding only. The current runtime 0.4.1 has since added schema v2, Credits/Mastery, deterministic aggregate automatic battle, boss gates, active/offline progression and balance simulation.

The 0.4.1 runtime still does **not** contain the intended complete game:
- no full Arena/Direct Battles mode;
- no integrated booster reveal/pull loop;
- no final shared creature/specimen progression model;
- no full Expedition battlefield visualization or offline return summary;
- no end-to-end dual-mode UX.

Use old code/data only when it can be migrated safely. Do not treat 0.1.1 screens or timer expedition as canonical design.

## Historical verification
The legacy prototype passed its historical unit tests at the time. This is not a statement about current browser/mobile QA.