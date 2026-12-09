# Roadmap — Capsule Archive incremental-first development

## Completed: 0.4.1 — automatic battle and balance lab
- [x] Incremental-first direction and Booster Pack Heroes / Dimensions reference hierarchy.
- [x] Schema v2, v1 migration and compatibility migration for earlier v2 saves.
- [x] One authoritative Credits/Mastery wallet and three research upgrades.
- [x] Active and offline progression use the same deterministic battle simulator.
- [x] Six creature combat profiles and three-member squad role calculations.
- [x] Standard waves, elite encounters, boss gates at 10/25/45 and chapter unlocks.
- [x] Boss failure preserves completed-wave rewards; ordinary encounter pressure slows progress instead of hard-locking the player.
- [x] Automatic battle dashboard replaces the manual expedition action.
- [x] Deterministic balance lab for active 5/15/30/60-minute and offline 1/4/8-hour cohorts.
- [x] CI runs syntax checks, unit tests and the balance lab; GitHub Pages deployment succeeded for the verified 0.4.0 slice.

## Next: 0.4.1 — balance and combat feedback
1. Inspect the new balance table and tune wave/boss curves so the first two chapters have deliberate pacing.
2. Add boss-specific identity and readable combat feedback without moving economy logic into rendering.
3. Add a useful offline return summary with waves, resources and stop reason.
4. Add browser smoke tests and a real mobile viewport review.
5. Profile on the low-end target hardware before adding heavier visuals.

## 0.5 — packs and collection progression
- [ ] Seeded pack outcomes with explicit odds and recoverable pending rewards.
- [ ] Chapter-specific pack pools.
- [ ] Creature and Combat Protocol reward categories.
- [ ] Duplicate fragments and first species rank-up.
- [ ] First discovery/repeat opening presentation rules.

## 0.6 — automation
- [ ] Configurable auto-buy rules with budgets and stop conditions.
- [ ] Batch/auto-open for a selected pack pool.
- [ ] Saved squad presets and chapter repeat policy.
- [ ] Automation unlocks paid for with Mastery.

## Later
- [ ] Expand toward 15 original creatures only after economy and collection loops are validated.
- [ ] Add further enemy traits, protocols and meaningful upgrade branches.
- [ ] Test optional Archive Recalibration/prestige after multiple chapters.
- [ ] Add avatar movement/world expansion only if it improves the core loop.
- [ ] Android/desktop wrappers only after stable Web play.

## Explicit non-goals for the current milestone
- No mandatory twitch combat or manual wave starts.
- No forced prestige/reset.
- No large art roster before pacing validation.
- No runtime 3D, heavy shaders or high-count particle effects.
