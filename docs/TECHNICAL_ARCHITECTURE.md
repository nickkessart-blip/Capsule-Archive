# Technical Architecture — incremental-first runtime

## Platform
Static HTML5, CSS and JavaScript ES modules. No backend for MVP. GitHub Pages compatible. No runtime CDN dependency.

## Source of truth
The domain simulator owns progress and battle outcomes. The renderer only visualizes state. Active and offline progression call the same deterministic battle function.

## Current implementation (0.4.1)
- `site/js/incremental-core.js`: authoritative Credits/Mastery state, wave reward rates and exponential upgrade costs/transactions.
- `site/js/battle-core.js`: role-based squad stats, enemy scaling, elite/boss encounters, survival calculations, wave completion and chapter unlocks.
- `site/js/save-service.js`: schema v2, v1 migration, validation and compatibility defaults for previously saved v2 profiles.
- `site/js/game-core.js`: routes both active and offline progress through the battle simulator.
- `site/app.js`: active progression tick, automatic battle dashboard, Credits/Mastery header and three research purchase controls.
- `scripts/balance-lab.js`: deterministic progression cohorts and combat-first/economy-first/balanced upgrade-order comparisons.
- Legacy profile, level/XP, ownership, fragments, team/style, pending pack and gems are preserved. Legacy coins become Credits; gems remain inert compatibility data.
- Battle metadata stores current/unlocked chapter, boss/enemy counts and the last encounter summary.
- Offline cap remains eight hours; the timestamp checkpoint is monotonic.

## Domain modules
- `incremental-core.js`: resource rates, wave duration, upgrade prices and pure purchase transactions.
- `battle-core.js`: deterministic encounter data and battle resolution. Rewards are paid only on completed waves.
- `save-service.js`: save schema, validation and migrations.
- `game-core.js`: transaction facade for app state, packs and progression.
- Rendering never owns economy calculations.

## Battle prototype
- Starter roles: scout, support and guardian.
- Standard enemy HP +6.5% per wave; enemy DPS +3.5%.
- Elite encounter every fifth non-boss wave; boss gates at 10, 25 and 45.
- Boss clear unlocks the next chapter. Defeat stops progression and preserves completed-wave rewards.
- See `docs/AUTO_BATTLE_SPEC.md`.

## Runtime/rendering
- DOM/CSS: archive, creature details, pack store, upgrades, settings and battle dashboard.
- Lightweight 2D runtime may later visualize the archive hub and automatic combat.
- Reuse the local Phaser 3.80 DevKit as baseline and benchmark against Phaser 3.90; see `DEVKIT_INTEGRATION.md`.
- No runtime 3D, heavy shaders, excessive particles or external CDN calls.

## Remaining integration work
1. Tune the first chapter and boss gates using `npm run balance`.
2. Add unique enemy/boss identity and combat animation.
3. Add seeded creature/Combat Protocol packs and fragment conversion.
4. Add offline return summary and automation policies.
5. Add browser/mobile smoke tests and low-end device profiling.

## Numeric model
JavaScript Number with finite/overflow validation. Current values are prototype balance inputs. Run chapter-length simulations before deciding whether a decimal/big-number library is needed.

## Testing
Unit tests cover rate calculation, exponential costs, purchases, wave completion, Mastery rewards, offline cap, clock rollback, save migration, role stats, boss gates and deterministic battle outcomes. Browser/mobile QA and low-end hardware benchmarking remain outstanding.

## Performance
Simulation cost depends on encounter events, not rendering frame rate. Offline simulation is capped at eight hours and stops at an encounter the squad cannot clear.
