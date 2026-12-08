# Architecture & Product Decisions

## Accepted baseline decisions
- D-001: Original IP only. Bakugan and Booster Pack Heroes are functional design references, not asset sources.
- D-003: Bakugan Dimensions informs the relationship between player identity, world hub, collection, squad, battles and RPG progression. Expanded by D-034.
- D-004: Web-first static HTML application; Android and desktop wrappers only after stable Web play.
- D-005: No backend or multiplayer in MVP.
- D-006: DOM/CSS for accessible menus and collection UI; lightweight 2D runtime for navigable hub and active defense scenes if validated by performance tests.
- D-007: Local versioned saves with migrations and export/import.
- D-008: Long-term content target is 15 species, two series, chapter-based booster pools and a three-creature squad; actual slice content stays deliberately small.
- D-012 through D-023: Existing approved art direction remains valid: sci-fi collectible × stylized fantasy, physically transforming dormant figures, mixed organic/mechanical/crystal materials, varied creature personalities, 2D pseudo-3D, expressive proportions, deliberate individual views, restrained tech UI, hybrid fantasy-science universe, two shape-language-led starter series and premium collectible miniature treatment.
- D-024: Common, Uncommon, Rare, Epic and Legendary are provisional prototype rarity tiers.
- D-025: Duplicates grant species fragments; overflow conversion requires balance validation.
- D-026: No real-money random pack purchase; reveal probabilities are visible.
- D-027: The legacy prototype has an eight-hour offline reward cap. This is not a core progression pillar for the new game.
- D-028: MVP is single-player and offline-first, with local save export/import.
- D-029: Transformation grammar is anticipation → physical shell release → creature reveal/emergence → identity pose.
- D-030: Separate species definitions from persistent owned specimens.
- D-031: Phaser version is not locked; compare available local versions in a measured spike.
- D-032: Full starter-roster goal remains 15 species (8 Wild Nature, 7 Ancient Forces), only after the new gameplay loop is proven.
- D-033: The deployed 0.1.1 tab-based HTML/CSS interaction prototype is scaffolding, not an architecture or gameplay lock.

## New accepted direction — 2026-12-09
- **D-034 — Dual design foundation.** Bakugan Dimensions and Booster Pack Heroes are equal foundations. Dimensions defines player/avatar identity, navigable hub/world, collection, three-creature squad, stats/skills and RPG progression. Booster Pack Heroes defines the active pack-driven wave-defense loop, Mastery upgrades and chapter-boss unlock progression. This supersedes the former D-002 priority that made idle collection the main game and battle only a support loop.
- **D-035 — Active defense replaces idle expeditions.** The primary battle mode is a real-time, readable wave-defense game around an original Archive Beacon. The first implementation uses three approach lanes, autonomous creature basic attacks and limited player decisions. A timed power-check report is not an acceptable substitute.
- **D-036 — Navigable 2D hub.** The player controls an original Archivist avatar in a compact 2D hub with functional stations and a route to the frontier. A tab-only dashboard is not the target hub.
- **D-037 — Three-creature squad.** The player prepares three owned creatures before a chapter attempt and assigns them to three initial defense lanes. Discovered creatures outside the active trio remain in reserve.
- **D-038 — Packs are integrated into battle.** Chapter-specific packs are bought with Battle Credits during intermissions. One pull reveals either a creature or a Combat Protocol. First discoveries persist in the Archive; duplicates convert to fragments. Exact probabilities are data-driven and tested.
- **D-039 — Mastery is long-term progression.** Survival and boss actions award Mastery, which is spent between runs on permanent improvements to the Archivist, creatures and protocols. Battle Credits remain a separate in-run pack currency.
- **D-040 — Boss-gated chapters.** Defeating a chapter boss unlocks the next frontier and a new booster pool. The initial prototype must prove one such unlock.
- **D-041 — Vertical slice scope.** One compact hub, one three-lane arena, three starter creatures, two regular enemy archetypes, one boss, five short waves, one starter booster pool, a small protocol set and a three-choice Mastery branch.
- **D-042 — Offline income is secondary.** The current eight-hour offline coin accrual is legacy convenience, not the main game loop. Do not build more passive idle systems until the active hub/defense/pack loop works.
- **D-043 — Limited but real player agency.** The player influences battle through squad and lane setup, pack choice, lane priority, reserve swaps during intermission and well-timed Protocol use. Avoid both fully idle combat and high-APM action demands.

## Superseded decisions
- D-002 (collection/pack opening primary, idle battle secondary) is superseded by D-034 through D-043. Collection remains a major permanent reward, but the world and active defense battle are equally central to the product.
- Any old roadmap item describing a single idle expedition as the target battle mode is obsolete.

## Deferred / validation decisions
- Exact runtime version (DevKit Phaser 3.80.0, latest Phaser 3.90.0, Phaser 4.2.1 or a smaller custom Canvas solution) requires a measured spike.
- Exact pack odds, Battle Credit income, Mastery costs, duplicate thresholds and boss tuning require simulation and playtests.
- Exact number of creatures and protocol slots deployed during a run may be adjusted after the first working battle prototype, without changing the three-creature pre-run squad foundation.

## Rejected for MVP
PvP, real-time multiplayer, trading, accounts/backend, paid random packs, ads, clans/chat, live operations, full 3D world and huge content campaigns.
