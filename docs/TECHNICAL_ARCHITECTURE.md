# Technical Architecture — incremental-first runtime

## Platform
Static HTML5, CSS and JavaScript ES modules. No backend for MVP. GitHub Pages compatible. No runtime CDN dependency.

## Source of truth
The domain simulator owns progress. Renderer frames only visualize it. The game produces the same economic result whether open or closed for an eligible offline interval.

## Current implementation (0.3.0)
- `site/js/incremental-core.js` is the single source of truth for Credits, Mastery, wave progress and upgrade levels.
- `site/js/save-service.js` owns schema v2 creation, validation and v1 migration.
- `site/js/game-core.js` routes pack duplicates, active progress and offline progress through the incremental state.
- `site/app.js` advances the simulation while the page is active, renders Credits/Mastery and exposes three upgrade purchase controls on the hub.
- Legacy profile, level/XP, species ownership, fragments, team/style and pending pack are preserved by migration.
- Legacy `coins` is converted to incremental `credits`; no second coin wallet is retained. Legacy `gems` remains as inert compatibility data and is not part of the current economy.
- Active and offline progression use the same simulator. Offline cap remains eight hours; the timestamp checkpoint is monotonic.

## Runtime/rendering
- DOM/CSS: archive, creature details, pack store, upgrades, settings, offline summary and results.
- Lightweight 2D runtime: animated archive hub and automatic battle visualization.
- Reuse the local Phaser 3.80 DevKit as baseline and benchmark against Phaser 3.90; see `DEVKIT_INTEGRATION.md`. Do not choose a version based on preference alone.
- No runtime 3D, heavy shaders, excessive particles or external CDN calls.

## Domain modules
- `incremental-core.js`: progression state, wave timing, Credits/Mastery rates, exponential upgrade costs and bounded offline simulation.
- `save-service.js`: schema v2, v1 migration and validation.
- Planned, not yet implemented: content registry, seeded pack service, battle simulator with enemies/bosses, mastery research and chapter gates.

## Remaining integration work
1. Replace the legacy expedition button flow with continuously visualized automatic combat.
2. Add the three starter role profiles and deterministic enemy/boss progression.
3. Add upgrade purchase controls and connect their transactions to `purchaseIncrementalUpgrade`.
4. Add seeded creature/Combat Protocol pack pools and fragment conversion.
5. Add offline return summary and automation policies.
6. Build a deterministic balance lab before tuning costs and rewards.

## Numeric model
JavaScript Number with finite/overflow validation. Current values are prototype balance inputs. Run chapter-length simulations before deciding whether a decimal/big-number library is needed.

## Testing
Unit tests cover rate calculation, exponential costs, purchases, wave completion, Mastery rewards, offline cap, clock rollback, deterministic simulation and v1 migration. Browser/mobile QA and low-end hardware benchmarking are still outstanding.

## Performance
Simulation cost depends on wave events, not rendering frame rate or elapsed animation frames. The active tab catches up bounded elapsed time; offline simulation is capped at eight hours.
