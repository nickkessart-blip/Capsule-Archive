# DevKit integration notes

**Reviewed:** 2026-12-09  
**Purpose:** reuse the user's existing offline HTML-game tooling without importing unrelated game mechanics or duplicating toolkit repositories.

## Sources inspected

### Canonical workspace
- Repository: https://github.com/nickkessart-blip/games-workspace
- Branch: `main`
- Shared toolkit: `_devkit/`
- Root README explicitly describes this as the shared DevKit and points to `GameDevkit` as a separate additional copy.
- Relevant 2D template: `_devkit/templates/game-2d/`
- Relevant scripts: `_devkit/scripts/`
- Relevant OpenCode skills: `.opencode/skills/`

### Additional mirror
- Repository: https://github.com/nickkessart-blip/GameDevkit
- Branch: `main`
- Contains a near-equivalent `_devkit/` tree and Phaser 3.80.0 template.
- Do not maintain project code in both toolkit repositories. Use `games-workspace/main` as the first reference because its root README establishes it as the shared workspace and it contains the relevant agent skills.

## Existing 2D template

Path: `games-workspace/_devkit/templates/game-2d/`

Verified characteristics:
- Local vendored Phaser **3.80.0** at `vendor/phaser/`.
- MIT license and a separate VERSION file are included.
- No runtime CDN requirement.
- Phaser Scale.FIT, Arcade Physics, separate Boot/Menu/Arena scenes, procedural textures, keyboard/touch input and a basic object-pool pattern.
- The example is a top-down survival shooter with shooting, dash and enemy waves. It is not a suitable direct gameplay template for Capsule Archive.
- The example draws most UI inside Phaser. Capsule Archive should keep collection, booster store, creature details, training, settings and results in DOM/CSS for accessibility and responsive layout.

### Reuse
Reuse the local vendor packaging pattern, scene lifecycle, scale/input setup, low-cost procedural placeholder drawing, and lessons about object pooling and pause handling.

### Do not reuse as product design
Do not copy the survival-shooter rules, player ship, wave balance, HUD composition, colors, enemy art or demo name. Capsule Archive needs a walkable compact hub and an objective-defense battlefield, not an arena shooter.

When Phaser is copied into Capsule Archive, also copy the exact VERSION and MIT license files. Keep the vendor library local and do not load a CDN.

## QA scripts available in games-workspace

- `_devkit/scripts/smoke.mjs`: boots a local static server and Chromium; detects console/page errors, failed requests, HTTP errors and external requests; saves a screenshot and report.
- `_devkit/scripts/capture.mjs`: desktop, landscape-mobile and portrait-mobile capture; records console/page errors and `__GAME_STATS__`.
- `_devkit/scripts/play-test.mjs`: simulates keyboard/mouse actions and checks that runtime stats change.
- `_devkit/scripts/visual.mjs`: image stats, contact sheet, pixel diff, palette and crop tools.

The game QA contract is:
```js
window.__GAME_READY__ = true;
window.__GAME_STATS__ = {
  scene: "hub",
  fps: 60,
  // add meaningful state fields such as player position, wave and Beacon HP
};
```
Only set READY after the first real frame is rendered. Update stats at a steady low frequency; do not make test globals part of gameplay logic.

## Relevant OpenCode skills

Read these files from the user's workspace when available:
- `.opencode/skills/game-2d-phaser/SKILL.md`
- `.opencode/skills/game-qa-playwright/SKILL.md`
- `.opencode/skills/visual-review/SKILL.md`

The Capsule Archive repository currently does not contain its own `.opencode/skills/` directory. Do not claim that it does. If the external workspace is unavailable in a future session, use this document and do not invent missing skill contents.

## Phaser version status — checked 2026-12-09

Official Phaser release pages show:
- Phaser 3 latest release: **3.90.0** (23 May 2025).
- Phaser 4 latest release: **4.2.1** (9 July 2026).
- The user's existing local template is **3.80.0**.

Practical recommendation:
1. Use the bundled 3.80.0 DevKit as the reproducible baseline.
2. Compare the same tiny hub/battle test on 3.80.0 and 3.90.0 before choosing the shipped Phaser 3 version.
3. Treat Phaser 4.2.1 as an optional research candidate, not an automatic upgrade. It is a major version with renderer/API changes and offers no proven benefit for this small low-end 2D game yet.
4. Consider a custom Canvas renderer only if Phaser's load/memory/runtime cost is measurably worse for the required scenes.

No performance benchmark has been run on the user's actual laptop in this audit. Do not describe a version as faster or declare weak-PC support until it has been measured there or under a clearly documented equivalent profile.

Official version evidence:
- https://phaser.io/download/phaser3
- https://phaser.io/download/phaser4
- https://github.com/phaserjs/phaser/releases
