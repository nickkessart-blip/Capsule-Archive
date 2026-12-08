# AI Handoff — Capsule Archive

Repository: nickkessart-blip/Capsule-Archive
Branch: main
State: playable prototype 0.1.0 committed under site/. GitHub Pages workflow added. Static validation passes, but the latest deploy failed while creating/enabling the Pages site because the Actions integration lacks permission to change repository Pages settings. Owner must enable Settings → Pages → Build and deployment → Source: GitHub Actions. Private-repo Pages eligibility depends on GitHub plan.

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
- The GitHub Pages repo is private. Do not change visibility. GitHub's configure-pages action tried enablement but the GitHub Actions integration was not authorized to create the Pages site. Manual repository Settings → Pages configuration is required. Private-repo Pages requires a paid GitHub plan; if blocked by plan, ask the owner before creating a separate public deployment-only repo. The public website itself is visible on the internet.

## Immediate next work
1. Ask owner to set repository Settings → Pages → Build and deployment → Source to GitHub Actions. Do not alter repo visibility. If GitHub Free blocks Pages for the private repo, obtain explicit permission before creating a separate public deployment-only repository. Then rerun workflow and get URL only from successful deployment output.
2. Run docs/PLAYTEST_GUIDE.md on desktop and a real Android phone.
3. Fix all issues in boot → hub → album → booster → reveal/claim → team/style → expedition/reward → reload.
4. Refactor app logic into data/domain/UI modules and add unit tests for save, pack odds, duplicate rewards, roster and expedition.
5. Improve expedition feedback while keeping it secondary to collection.
6. Replace atlas placeholders with independent layered creature art, including dormant/intermediate/active states.
7. Benchmark Phaser 3.80 and 3.90 only before expanding visual scene complexity.

## Commands
Local preview from the repository root:
python -m http.server 8000 --directory site
Then open http://localhost:8000. From phone on same Wi-Fi use PC LAN IP with port 8000. Do not use file://.

## Reporting rule
10 domain tests passed in the Actions run log. Do not say deployed/live until Actions deployment is successful. Do not say mobile-tested until tested on a physical Android device. Commit every coherent task together with CHANGELOG, ROADMAP, ASSET_CATALOG and this handoff. Keep instructions short and do not ask the user to reconnect GitHub.
