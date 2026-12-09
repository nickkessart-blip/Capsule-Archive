# Architecture & Product Decisions

## Existing accepted foundations
- D-001: Original IP only. Bakugan and Booster Pack Heroes are functional references, not asset sources.
- D-003: Dimensions informs player identity, hub, collection, squad and RPG growth.
- D-004: Web-first static application; Android/desktop wrappers only after stable Web play.
- D-005: No backend or multiplayer in MVP.
- D-006: DOM/CSS for accessible menus and collection; lightweight 2D runtime for visual scenes only if justified.
- D-007: Local versioned saves with migrations and export/import.
- D-008: Long-term target is 15 species, two series and a three-creature squad; initial slice content remains small.
- D-012 through D-023: Approved art direction remains: sci-fi collectible × stylized fantasy; physical dormant-to-active transformations; mixed organic/mechanical/crystal materials; varied personalities; 2D pseudo-3D; coherent hybrid fantasy-science world; Wild Nature and Ancient Forces; premium collectible miniature treatment.
- D-024: Five prototype rarity tiers remain provisional.
- D-025: Duplicates grant species fragments; overflow requires balance validation.
- D-026: No real-money random packs; probabilities visible.
- D-028: Single-player and offline-first, with local save export/import.
- D-029: Transformation grammar is anticipation → physical release → emergence → identity pose.
- D-030: Separate species definitions from persistent owned specimens.
- D-031: Phaser version is not locked; compare available local versions.
- D-032: Full starter roster target remains 15 only after the economy is proven.
- D-033: Deployed 0.1.1 is scaffolding, not a gameplay/renderer lock.

## Clarified reference hierarchy
- **D-034 — Incremental-first product hierarchy.** Booster Pack Heroes is the primary gameplay/genre reference for incremental auto-battler progression. Bakugan Dimensions is the supporting world/avatar/collection/RPG structure. The game is not a 50/50 hybrid of active tower defense and MMO exploration.
- **D-035 — Automatic combat.** The squad attacks and advances waves without constant manual input. Combat scenes visualize deterministic domain progression; they do not own rewards or offline calculations.
- **D-036 — Decision-led player agency.** Main player decisions are pack choice, squad composition, upgrade order, research, chapter choice and automation rules. Optional active interventions may accelerate progress but are never required for baseline viability.
- **D-037 — Booster pools.** Chapter-specific packs contain original creatures and Combat Protocols. First discoveries persist; duplicates become fragments.
- **D-038 — Mastery.** Wave milestones and bosses award persistent Mastery for permanent research and automation.
- **D-039 — Chapter bosses.** Boss milestones unlock new chapters, pack pools and mechanics.
- **D-040 — Collection target.** Fifteen original species is a later content target, not a first-slice requirement.
- **D-041 — Offline progress.** Offline simulation uses the same deterministic progression rules as active time, initially capped at eight hours.
- **D-042 — Automation ladder.** Auto-attacks and routine reward collection exist from the start; batch opening, auto-buy and chapter auto-advance unlock later with explicit player rules.
- **D-043 — Hub friction.** The archive hub provides player identity and direct station access. Mandatory avatar walking is not required for core actions.

## Incremental economy decisions — 2026-12-09
- **D-044 — Three initial progression resources.** Credits pay for boosters and early upgrades; Mastery pays for permanent research/automation; Species Fragments improve the specific creature producing the duplicate. Do not add a premium currency.
- **D-045 — Compounding upgrade model.** Starter branches are Combat Power, Credit Yield and Mastery Research. Costs grow exponentially; rewards and difficulty scale together. Each upgrade requires a measurable effect and simulation coverage.
- **D-046 — Offline is not coin-only.** Offline progress advances the broader incremental simulation and produces the same eligible rewards as active play, with a clear summary and idempotent save transaction.
- **D-047 — Prestige is deferred and optional.** An Archive Recalibration layer may be tested after multiple chapters. It must preserve core collection and unlock new mechanics; no forced reset in the first chapter.
- **D-048 — Balance lab before content expansion.** Test active 5/15/30/60-minute sessions and 1/4/8-hour offline intervals, plus multiple upgrade paths and random outcomes before tuning the production economy.
- **D-049 — Incremental-first MVP.** The first vertical slice proves automatic wave progression, resource production, packs, squad optimization, upgrades, offline progress and a boss-gated pack unlock. It is not a manually operated tower-defense mission.

## Superseded direction
- The previous D-034 statement that Dimensions and Booster Pack Heroes were equal foundations is clarified by this hierarchy: they have different jobs, and incremental progression is the primary genre.
- The earlier real-time/manual defense plan (old D-035/D-041) is superseded by automatic battle progression.
- Any requirement to walk the avatar between hub stations before using core systems is superseded by direct one-tap access.
- Any statement that offline progression is optional or only a coin bonus is obsolete.
- The former D-043 emphasis on manual lane/ability intervention is superseded by decision-led, low-input play.

## Deferred / validation decisions
- Exact costs, reward growth, wave scaling and offline cap upgrades require balance simulations and playtests.
- Exact auto-open, auto-buy and chapter auto-advance unlock points require validation.
- Prestige multiplier/resource and reset scope remain undecided until multi-chapter progression exists.
- Renderer version requires a measured comparison on target hardware.

## Rejected for MVP
PvP, real-time multiplayer, trading, backend accounts, paid random packs, ads, clans/chat, live operations, full 3D world, twitch combat and huge content campaigns.

- **D-050 — Deterministic battle resolution.** Squad roles, enemy scaling, elites and boss gates are resolved in a renderer-independent simulator. Completed-wave rewards are paid once; the UI is only a projection of that state.
- **D-051 — Boss-only hard progression gates.** A squad that cannot survive a boss stops at that gate and keeps completed rewards. Ordinary/elite pressure increases fight duration rather than permanently stopping idle progress, preventing non-boss softlocks.
- **D-052 — Chapter milestone prototype.** Boss waves 10, 25 and 45 unlock chapters 2, 3 and 4 respectively. These numbers are provisional and must be retuned from balance lab and playtest evidence.
