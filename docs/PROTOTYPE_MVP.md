# Legacy Prototype 0.1.1 — implementation reference

> **Important:** this is the previous tab-based prototype, not the canonical game design. The accepted game is now defined in `GAME_BIBLE.md`, `CORE_LOOP.md`, `DEFENSE_BATTLE_SPEC.md` and `MVP_SCOPE.md`.

The current app is a static HTML/CSS/JavaScript interaction prototype with:
- archive/profile screen;
- six temporary test species;
- Field and Relic creature-only packs;
- CSS capsule opening;
- three-member roster and four simple Fighting Style multipliers;
- one timer-driven expedition that checks team power and prints a result;
- LocalStorage, JSON export/import, reset and eight-hour offline coin accrual;
- PWA manifest and Service Worker;
- domain rules in `site/js/game-core.js` and test coverage in `tests/game-core.test.js`.

It does **not** contain the future gameplay systems:
- no player-controlled avatar or navigable world hub;
- no wave-based defense battlefield, enemy movement or Beacon health;
- no meaningful player battle inputs;
- no in-run pack purchasing or Combat Protocols;
- no Mastery upgrades or chapter boss progression;
- no save schema v2 or v1 migration.

The six current species and two packs are placeholders. Their structure can inform later data migration, but they are not final content.

## Verification status
GitHub Actions run 48187843967 completed successfully for the legacy prototype. Ten domain unit tests passed. Browser-level interaction tests and physical Android tests have not been completed.
