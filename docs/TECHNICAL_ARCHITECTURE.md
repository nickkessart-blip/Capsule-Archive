# Technical Architecture

## Platform
Static HTML5 app, CSS, ES modules. No backend for MVP. GitHub Pages compatible. Run via local HTTP server, never file://. No CDN or runtime network dependency.

## Rendering
DOM/CSS for album, pack store, settings, inventory and navigation. Phaser only where a canvas scene materially improves reveal or battle presentation. Compare Phaser 3.80.0, 3.90.0 and 4.2.1 in a limited spike before locking version.

## Layers
- UI: screens and components.
- Domain: pack, collection, roster, battle, economy.
- Content: validated JSON/JS definitions.
- Persistence: versioned local save, migrations, backup/export.
- Platform adapter: clock, haptics, safe area and storage.

## Domain contracts
ContentRegistry, PackService, CollectionService, DuplicateService, RosterService, BattleSimulator, IdleRewardService, ProgressionService, EconomyService, SaveService, PlatformAdapter. Introduce only when each has a real, testable responsibility.

## Idle calculation
Persist lastClaimAt. On next launch calculate elapsed wall-clock time, clamp to a configured cap, simulate rewards deterministically, and update timestamp. Service Workers are not a reliable background timer and must not be used as one. Handle clock rollback and corrupted timestamps.

## Performance
Target low-end Intel i3 / 6 GB RAM / GeForce 620M-class machine. Keep sprites small, avoid continuous particles and expensive filters, cap active entities, profile mobile browser. Record load time, frame time, asset bytes and memory where measurable.

## Tests
Pure domain unit tests; integration for open-pack-to-save; smoke browser test; screenshot capture and visual review; mobile viewport and touch checks; no external requests.


## Prototype 0.1 implementation note
The first deployed candidate is deliberately simpler than the long-term architecture:
- site/index.html is the semantic screen shell.
- site/styles.css contains responsive layout and CSS capsule-open animation.
- site/app.js currently contains the six-species data, UI rendering, collection, pack, roster, expedition and persistence logic. Extract pure domain modules and deterministic tests before the next major feature.
- site/sw.js and site/manifest.webmanifest provide static offline caching and install metadata.
- No build step, framework, CDN or runtime network dependency.
- The current expedition is a deterministic/simple team power check with a timed combat report. It is not a full battle simulator.
- Generated WebP hero and six-creature atlas are prototype art only. Final production art needs independent editable source layers and dormant/intermediate/active states.


## Prototype domain modules
- site/js/game-data.js: species definitions, packs, rarity order and initial save profile.
- site/js/game-core.js: save validation, weighted pack selection, duplicate claim, team power, offline reward cap and expedition result.
- tests/game-core.test.js: deterministic Node tests. Run npm run verify from repository root.
- site/app.js remains the UI coordinator and owns DOM event handlers/rendering. Avoid adding more business rules there; add them to game-core.js with tests.
- Service Worker cache is versioned and precaches both domain modules for reliable first offline use.
