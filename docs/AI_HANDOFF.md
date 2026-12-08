# AI Handoff — Capsule Archive

Repository: nickkessart-blip/Capsule-Archive
Branch: main
State: playable prototype 0.1.0 committed under site/. GitHub Pages deployment succeeded in Actions run 48186835175. Published URL: https://nickkessart-blip.github.io/Capsule-Archive/. Repository remains private; deployed Pages site is public.

## Mandatory reading
1. AGENTS.md
2. MASTER_PROMPT_RU.md
3. docs/GAME_BIBLE.md and docs/DIMENSIONS_FOUNDATION.md
4. docs/MVP_SCOPE.md and docs/ROADMAP.md
5. docs/DECISIONS.md and docs/OPEN_QUESTIONS.md
6. docs/ART_BIBLE.md and docs/VISUAL_REFERENCE_GUIDE.md
7. docs/PROTOTYPE_MVP.md and docs/PLAYTEST_GUIDE.md
8. docs/TECHNICAL_ARCHITECTURE.md and docs/ASSET_CATALOG.md
9. research/REFERENCE_CATALOG.md and .opencode/skills/README.md

## Product canon
- Original IP only. Bakugan Dimensions is a systems reference; never copy protected art, names, character silhouettes, toy designs, music, or UI.
- Preserve the Dimensions-inspired relationship: Brawler identity → functional hub → permanent creature album → team of three → fighting style → battle → layered rewards and progression.
- Collection and pack opening are the primary product value; expeditions support collection progression.
- Web-first, offline-first, static HTML/CSS/JavaScript. No backend/account/multiplayer in MVP.
- Five rarity levels, Field and Relic packs, one guaranteed creature per pack, published odds.
- Duplicate species yield species fragments; overflow into Archive Data is still a design target and requires further implementation.
- Eight-hour initial offline reward cap.
- Six prototype species currently exist; approved full-content goal remains 15.

## Implemented 0.1.0
- site/index.html, site/styles.css, site/app.js, site/js/game-data.js, site/js/game-core.js.
- Archive hub with Brawler profile and selected featured creature.
- Album filters: all, Wild Nature, Ancient Forces, rare. Unknown silhouettes and selected creature details.
- Field/Relic boosters with visible odds and one creature per pack.
- Capsule reveal with separate rotating shell panels, core and creature emergence. Unclaimed paid reveal persists after closing/reload.
- Team of three and four presets (Rush, Guard, Control, Combo). Duplicate slot assignment is rejected.
- One basic simulated expedition, rewards and Brawler XP.
- LocalStorage save, JSON export/import, reset, up to 8 hours offline rewards.
- Pure domain rules extracted to game-core.js; 10 Node unit tests in tests/game-core.test.js.
- npm scripts: npm run verify runs Node syntax checks and the test suite.
- PWA manifest, icon, Service Worker cache.
- Cropped generated concept artwork in site/assets/emberhorn-concept.webp and site/assets/creature-atlas.webp.

## Important implementation limits
- 0.1.0 is a functional interaction prototype, not a finished game. Expedition is a simple power check/timed report, not a tactical battle simulator.
- Reveal is CSS-based, not a Phaser/Canvas scene. This is intentionally a very lightweight first test, not a final renderer decision.
- Screen/UI wiring remains in site/app.js; the main data and game rules are now extracted into site/js modules. Continue extracting UI event modules only when necessary.
- Creature atlas uses crops from the user's own generated reference boards. Some cards retain embedded framing; these are temporary placeholder art, not final production sprites.
- No third-party open-source asset pack has been imported yet. Current visual files are original generated concept crops plus original inline SVG/icon work. For later asset integration, verify the exact per-asset license and attribution.
- Browser-based interaction testing and physical Android QA have not yet been completed.
- The GitHub repository remains private. Pages deployment succeeded on 2026-12-08/09 via Actions run 48186835175. Published URL: https://nickkessart-blip.github.io/Capsule-Archive/. The deployed website is public. Do not change repository visibility.

## Immediate next work
1. Run docs/PLAYTEST_GUIDE.md on desktop and a real Android phone; capture real browser issues.
2. Fix issues in boot → hub → album → booster → reveal/claim → team/style → expedition/reward → reload.
3. Expand tests for corrupted/imported saves, reset, pending reward and screen-level interactions.
4. Improve expedition feedback while keeping it secondary to collection.
5. Replace atlas placeholders with independent layered creature art, including dormant/intermediate/active states.
6. Benchmark Phaser 3.80 and 3.90 only before expanding visual scene complexity.

## Commands
Local preview from the repository root:
python -m http.server 8000 --directory site
Then open http://localhost:8000. From phone on same Wi-Fi use PC LAN IP with port 8000. Do not use file://.

## Reporting rule
10 domain tests passed in the Actions run log. Do not say deployed/live until Actions deployment is successful. Do not say mobile-tested until tested on a physical Android device. Commit every coherent task together with CHANGELOG, ROADMAP, ASSET_CATALOG and this handoff. Keep instructions short and do not ask the user to reconnect GitHub.
