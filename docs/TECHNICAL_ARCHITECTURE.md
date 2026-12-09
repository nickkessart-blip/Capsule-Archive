# Technical Architecture — incremental-first runtime

## Platform
Static HTML5, CSS and JavaScript ES modules. No backend for MVP. GitHub Pages compatible. No runtime CDN dependency.

## Source of truth
The **domain simulator owns progress**. Renderer frames only visualize it. The game must produce the same result whether open, in a background tab or closed for an eligible offline interval.

## Runtime/rendering
- DOM/CSS: archive, creature details, pack store, upgrades, settings, offline summary and results.
- Lightweight 2D runtime: animated archive hub and automatic battle visualization.
- Reuse the local Phaser 3.80 DevKit as baseline and benchmark against Phaser 3.90; see `DEVKIT_INTEGRATION.md`. Do not choose a version based on preference alone.
- No runtime 3D, heavy shaders, excessive particles or external CDN calls.

## Domain modules
- `incremental-core.js`: progression state, wave timing, Credits/Mastery rates, exponential upgrade costs and bounded offline simulation. Added as a prototype module; not yet integrated into the legacy save/UI.
- `content-registry.js`: validated species, specimens, protocols, enemies, pack pools and chapters.
- `pack-service.js`: seeded draws, costs, pending results and auto-open policies.
- `collection-service.js`: specimens, first discoveries and duplicate fragments.
- `roster-service.js`: three-creature squad, roles and synergies.
- `battle-simulator.js`: automatic squad/enemy/boss simulation and milestone rewards.
- `mastery-service.js`: permanent research and automation unlocks.
- `chapter-service.js`: boss gates and new pack pools.
- `save-service.js`: schema v2, v1 migration, validation and export/import.

Do not create all modules immediately; extract them when each has a tested responsibility.

## Incremental/offline simulation
- Active and offline progression call the same pure domain functions.
- Use event-based wave completion or a bounded fixed-step simulation. Do not run every missed animation frame for offline time.
- Initial offline cap: eight hours, configurable/upgradable later.
- Return summary reports elapsed time, Credits, Mastery, waves and stopping boundaries.
- Clock rollback yields zero negative time and does not move lastSeen backwards.
- Persist the new checkpoint and reward transaction atomically to prevent repeated claims.
- Stop at unconfigured choice boundaries; later explicit automation policies may cross them.

## Save and migration
The deployed prototype uses schema v1. The next integrated game requires schema v2. Preserve valid profile, collection discoveries, fragments and currencies. Unknown/malformed values must be recoverable and must not corrupt the source save. Maintain a backup before migration.

## Numeric model
The current progression prototype uses JavaScript Number with finite/overflow validation. Use compact display notation for large values. Balance simulations must determine whether the first chapters stay within useful precision. Introduce a decimal/big-number library only before the economy exceeds safe numeric precision, not as an unnecessary early dependency.

## Testing
Unit tests: rate calculation, exponential cost curves, purchase transactions, wave completion, Mastery rewards, offline cap, clock rollback, determinism and save migration.

Balance simulation: active and offline cohorts, alternate purchase orders, lucky/unlucky pack outcomes, early and late waves, boss wall detection, offline/active parity and precision bounds.

Browser integration: first run → auto-battle → pack → collection → upgrade → offline return → boss → next chapter. Include console, network, mobile viewport and screenshot checks.

## Performance
Target low-end laptops and mobile browsers. Keep runtime entities low; simulation cost should depend on wave events, not rendering frame rate or elapsed animation frames.
