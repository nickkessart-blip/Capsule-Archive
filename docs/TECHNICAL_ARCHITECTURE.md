# Technical Architecture — new direction

## Platform
Static HTML5, CSS and JavaScript ES modules. No backend for the MVP. GitHub Pages-compatible and offline-capable after the first successful load. No CDN or runtime network dependency.

## Runtime and rendering
- DOM/CSS for profile, collection, pack shop, training, settings, result panels and accessibility-friendly overlays.
- A lightweight 2D scene runtime for the navigable hub, reveal stage where helpful, and wave-defense battlefield.
- User-owned shared DevKit provides a working local Phaser 3.80.0 baseline. Compare it with Phaser 3.90.0 before selecting the shipped v3 runtime; Phaser 4.2.1 is optional research, not an assumed upgrade. Version availability and reuse details are in `DEVKIT_INTEGRATION.md`.
- Benchmark boot time, local payload size, memory, stable frame time, keyboard/touch input and offline operation on target devices. No version is declared faster from release notes alone.
- Keep all runtime packages local. Do not load scripts from a CDN.
- No real-time 3D, high-end shaders, large continuous particle systems or unnecessary physics.

## Scene boundaries
- `BootScene`: asset manifest, save load and runtime readiness.
- `HubScene`: Archivist movement, world collision, stations and transition points.
- `DefenseScene`: Beacon, lanes, waves, enemies, defenders and battle feedback.
- `RevealScene` or DOM overlay: physical pack opening and result confirmation.
- DOM overlays: collection details, squad configuration, pack odds, upgrades, settings and result summary.

## Domain layers
1. **Content:** species, specimens, protocols, enemies, chapters, pack pools and wave data.
2. **Domain:** seeded RNG, collection, pack purchases, lane assignments, combat rules, Mastery and chapter unlocks.
3. **Simulation:** deterministic wave/attack timeline and state transitions.
4. **Presentation:** Phaser or Canvas scene rendering plus DOM interface.
5. **Persistence:** schema-versioned local save, migration, validation and backup.
6. **Platform adapter:** clock, storage, safe-area, vibration and input abstraction.

## Proposed domain modules
- `content-registry.js`: validate and expose all game definitions.
- `pack-service.js`: seeded draws, costs, chapter pools, pending pulls.
- `collection-service.js`: species and specimen ownership, discovery history.
- `duplicate-service.js`: fragment conversion and overflow rules.
- `roster-service.js`: three-creature squad, lane assignment, reserve.
- `defense-simulator.js`: fixed-step deterministic wave/combat state.
- `wave-director.js`: authored wave schedule and boss phases.
- `mastery-service.js`: rewards, permanent upgrades and unlock requirements.
- `chapter-service.js`: boss-clear gates and next pack/region unlock.
- `save-service.js`: schema v2, migrations and validation.
- `platform-adapter.js`: storage, clock, touch, safe-area and vibration.

Create modules only when there is a real responsibility and a test for it. Avoid a monolithic `app.js` and avoid service proliferation for naming's sake.

## Save and migration
The deployed prototype uses schema version 1. New gameplay data requires schema version 2. A migration must preserve currencies, discovered species, fragments, owned instances, squad choices and profile progress where valid. Invalid or unknown fields must not crash the game; offer recoverable backup/export behavior.

Persist at stable transaction boundaries:
- after a pack pull is claimed;
- after an intermission purchase/choice;
- after a wave ends;
- after Mastery/upgrade spend;
- after boss clear or final loss result.

Pending pack pulls must prevent duplicate purchase and duplicate claim after reload.

## Determinism and testing
Use seeded RNG and stable simulation time steps. Unit tests cover:
- pack pool boundaries and invalid pools;
- duplicate draws and unique specimen IDs;
- lane assignment and team constraints;
- enemy pathing and Beacon damage;
- allied attack ranges and cooldowns;
- wave escalation and boss phases;
- run win/loss and reward retention;
- Mastery spend and chapter unlock;
- save migration v1 → v2 and invalid-save recovery.

Browser integration tests cover hub movement, station interaction, run start, intermission pack opening, reveal recovery, battle completion and save reload. Use the shared DevKit smoke/capture/play-test and visual-review scripts when available; exact tool paths are in `DEVKIT_INTEGRATION.md`.

## Performance
Target low-end laptops and Android browsers. Keep sprites and scene counts small, cap simultaneous enemies/effects, avoid full-screen blur and continuous particles, and profile real frame time. Never claim low-end support without a measured test or clearly labeled approximation.
