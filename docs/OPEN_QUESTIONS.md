# Open Questions and validation plan

The user has clarified the product hierarchy: Capsule Archive is an incremental game first. The broad direction is settled. Remaining questions are validation tasks, not reasons to stall development.

## Economy and pacing
- Run balance simulations at 5, 15, 30 and 60 minutes.
- Run offline simulations at 1, 4 and 8 hours.
- Compare Combat Power, Credit Yield and Mastery Research purchase orders.
- Find the first boss wall and determine whether collection/upgrade choices solve it.
- Ensure offline returns are useful but do not make active play pointless.
- Check exponential cost/reward curves and Number precision at late waves.

## Combat and collection
- Replace abstract wave timing with a team/enemy/boss-aware deterministic simulator.
- Validate that three creature roles produce genuinely different progression outcomes.
- Tune chapter pack odds and Protocol frequency.
- Define duplicate thresholds and the first species rank-up choices.
- Decide exactly when batch-open, auto-buy and chapter auto-advance unlock.

## Save and offline integrity
- Create schema v2 and v1 migration.
- Preserve valid owned creatures, fragments, currencies and player progress.
- Test interrupted saves, repeated offline claims, clock rollback and export/import.
- Report why offline simulation stopped at a boss or decision boundary.

## UX and presentation
- Keep the hub one tap away from packs, collection and upgrades.
- Show Credits/s, next-wave time, upgrade cost and estimated payback.
- Make the reveal satisfying once and efficient for repeat openings.
- Check touch targets, reduced motion and portrait layout.

## Prestige
- Do not add prestige before multiple chapters exist.
- Later, test whether Archive Recalibration adds new mechanics and meaningful decisions rather than resetting progress for a trivial multiplier.
