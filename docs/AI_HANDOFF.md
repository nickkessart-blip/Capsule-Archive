# AI Handoff — Capsule Archive

**Repository:** nickkessart-blip/Capsule-Archive  
**Branch:** main  
**Last reviewed:** 2026-12-09  
**Target:** incremental-first auto-battler, current implementation slice 0.4.1.

## Canonical direction
- Main genre: incremental / idle creature collection.
- Booster Pack Heroes: booster pools, automatic auto-battler defense, wave scaling, Mastery upgrades and chapter bosses.
- Bakugan Dimensions: avatar, hub, creature archive, three-creature squad and RPG framing.
- Core loop: automatic combat → Credits/Mastery → boosters/upgrades → creature/protocol discoveries → improved squad/automation → chapter boss → new chapter.
- Offline progression uses the same deterministic battle simulator, initially capped at eight hours.
- Prestige is optional and deferred until after multiple chapters.
- No mandatory walking, twitch battle control or click-to-collect chores.

## Verified implementation
- `site/js/incremental-core.js`: progression state, Credits/Mastery, wave reward rates and exponential upgrade transactions.
- `site/js/battle-core.js`: deterministic squad stats, enemy/elite/boss scaling, survival checks, wave rewards and chapter gates.
- `site/js/save-service.js`: schema v2 creation, validation, v1 migration and compatibility upgrade for earlier v2 saves missing battle metadata.
- `site/js/game-core.js`: active/offline progression both route through `simulateBattleProgress`; one Credits wallet.
- `site/app.js`: automatic battle dashboard, live wave/chapter/progress display and three research purchase controls.
- `site/index.html`: old manual expedition button removed; battle screen is now an automatic status view.
- `tests/battle-core.test.js`: role stats, automatic wave rewards, first boss, second boss wall, empty squad and Combat Power scaling.
- `tests/game-core.test.js`: v1 and earlier-v2 save compatibility.
- `scripts/balance-lab.js`: deterministic 5/15/30/60-minute active and 1/4/8-hour offline cohorts, plus three 60-minute upgrade orders including a balanced strategy. Run with `npm run balance`.

## Current battle rules (prototype values)
- Starter team: Aetherfox (scout), Mossling (support), Basaltide (guardian).
- Enemy HP grows 6.5% per wave; enemy damage grows 3.5%.
- Every fifth non-boss wave is elite; boss gates are waves 10, 25 and 45.
- Elite rewards ×1.35; boss rewards ×2.
- A boss the squad cannot survive stops progression at that gate; regular/elite setbacks slow the fight instead of permanently softlocking idle progress. Completed-wave rewards are retained.
- First boss unlocks chapter 2; wave 25 unlocks chapter 3; wave 45 unlocks chapter 4.
- See `docs/AUTO_BATTLE_SPEC.md` for formulas and limitations.

## Balance lab baseline
- No-purchase starter squad: wave 11 at 5m, wave 22 at 15m, wave-25 boss wall by 30m. Offline 1/4/8h all stop at wave 25.
- Combat-first and balanced upgrades reach wave 45 and two bosses in 60m; economy-first remains at wave 25. This is a strong strategy-order gap and is the first target for balance tuning.
- Full table and interpretation: `docs/AUTO_BATTLE_SPEC.md`.

## Known incomplete work
- Battle resolution uses aggregate deterministic squad stats, not individual persistent HP or a turn-by-turn combat log.
- Enemy art is a shared placeholder; boss-specific models/arenas/abilities are not implemented.
- Combat Protocol packs, seeded pulls, creature rank-ups, automation policies and chapter-specific pack pools remain unimplemented.
- Balance values are scaffolding, not approved final tuning.
- Browser, Android and low-end PC QA have not been performed for this slice.

## Next tasks
1. Run and inspect the balance lab including the balanced strategy; tune the first 45 waves so early bosses are achievable with sensible upgrade choices.
2. Add boss-specific enemy identities and a lightweight readable battle animation without moving economy logic into rendering.
3. Add Combat Protocol rewards and seeded pack results.
4. Add a proper offline return summary and automation policies.
5. Add browser/mobile smoke tests and inspect on the target low-end hardware.

## Local preview
```bash
npm install
npm run verify
npm run balance
python -m http.server 8000 --directory site
```
Open `http://localhost:8000`; do not use `file://`.
