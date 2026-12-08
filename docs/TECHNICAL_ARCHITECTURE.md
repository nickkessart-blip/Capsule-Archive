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
