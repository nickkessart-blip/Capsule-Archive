# Changelog

## [0.1.0] - 2026-12-08
- Initial product foundation and master prompt.
- Bakugan Dimensions adaptation and atomic mechanic analysis.
- Collection, booster, idle battle, economy and UX specifications.
- Technical architecture, MVP scope, roadmap and risk register.
- OpenCode project agents and skills.
- Reference catalog for official games, incremental games, GitHub resources and technology.
- Two research PDFs in the complete project archive.
- Toolchain verification: Phaser 3.90 / 4.2.1, Capacitor 9.1.1 and Tauri 2.12.
- Clarified offline idle rewards as elapsed-time simulation on next launch, not a background timer.

## [0.1.0-playable] - 2026-12-09
- Added responsive Brawler hub, album, booster selection, team setup, Fighting Styles and expedition screens.
- Implemented Field and Relic packs with visible odds and one guaranteed creature.
- Added CSS capsule-opening animation with separate physical shell panels and creature reveal.
- Added durable pending reward state, local save, import/export, duplicate fragments and 8-hour offline reward cap.
- Added an original cropped Emberhorn hero image and a six-creature WebP atlas from the user's previously generated concept boards.
- Added PWA manifest, SVG app icon, Service Worker offline cache and GitHub Pages deploy workflow.
- Split runtime into index.html, styles.css and app.js.
- JavaScript syntax validation is configured in the GitHub Actions workflow; check actual run result before claiming validation passed.
- Real browser and physical Android testing remain outstanding.

- Pages static validation completed successfully, but automatic Pages site creation was blocked because the Actions integration cannot change repository Pages settings. Manual Settings → Pages → Source: GitHub Actions is required; private-repository Pages also depends on the GitHub plan.

- Extracted species definitions and pack configuration to site/js/game-data.js; extracted validation, pack rolls, duplicate claims, roster power, expedition rewards and offline cap to site/js/game-core.js.
- Added 10 deterministic Node unit tests for initial save, save validation, pack odds, duplicate rewards, roster rules, offline cap and expedition XP.
- Service Worker cache version bumped and now preloads the game data/domain modules.

## [0.1.1] - 2026-12-09
- Confirmed successful GitHub Pages deployment; recorded the public preview URL while keeping the source repository private.
- Fixed the Settings → Reset Save action, which referenced an undefined initial-save variable and could fail at runtime.
- Updated README, roadmap, playtest guide and AI handoff to reflect the actual deployment state and next QA tasks.
