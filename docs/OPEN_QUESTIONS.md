# Open Questions and validation plan

The user has accepted the dual-foundation direction. No broad concept question blocks the next production step. Remaining work should be solved by testing, not by sending long questionnaires.

## Technical validation
- Compare local renderer options using the same tiny hub and defense scene.
- Decide whether the 2D hub and battlefield share one runtime.
- Measure boot time, bundle size, frame time, memory and touch input.

## Battle validation
- Test readability of three lanes on desktop and portrait mobile.
- Tune Beacon health, enemy speed, spawn intervals and attack cooldowns.
- Verify that Guardian, Striker and Controller roles produce different team decisions.
- Tune the cost and frequency of pack purchases.
- Validate the player's control load: lane priority, Protocol timing and between-wave swaps.
- Tune Mastery retention after a failed run and boss difficulty.

## Collection and economy
- Balance creature/protocol chances per chapter pool.
- Choose fragment thresholds and duplicate overflow behavior.
- Confirm that every protocol has a distinct tactical purpose.
- Tune permanent Mastery upgrade costs and chapter unlock requirements.
- Validate save v1 → v2 migration and recovery from malformed saves.

## UX and art
- Validate the size and navigation of the first hub.
- Establish a visual identity for the Archive Beacon and three lane paths.
- Ensure all creature transformations read on small screens.
- Test touch targets, reduced motion and color-independent rarity markers.

The assistant should choose sensible defaults and resolve reversible details autonomously. Ask the user only when a decision is irreversible or materially changes the product.
