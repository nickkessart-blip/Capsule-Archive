# Prototype MVP 0.1.0

## What the player can do
1. Enter the archive with a local Brawler profile, rank/level and two currencies.
2. Browse the collection and filter Wild Nature / Ancient Forces / Rare.
3. See unknown silhouettes and inspect found creatures.
4. Buy a Field or Relic booster with in-game coins. Odds are displayed and exactly one creature is selected.
5. Watch a dormant capsule split into two shell panels; the core is revealed and the creature emerges.
6. Claim the result into the collection. A paid but unclaimed reward remains pending after closing or reloading.
7. Assign up to three owned creatures to the roster and choose Rush, Guard, Control or Combo.
8. Start the Forgotten Bastion expedition and receive coins and Brawler XP.
9. Keep local progress, export/import a JSON backup, and receive up to eight hours of offline coin credit.
10. Open the installed PWA/offline shell after the first successful online load and Service Worker installation.

## Current prototype content
Six test creatures: Aetherfox (Uncommon), Mossling (Common), Emberhorn (Rare), Noctyra (Epic), Solwyrm (Legendary), Basaltide (Common). Three are granted at the start.

## Technical implementation
Static HTML/CSS/JavaScript. DOM for screens and navigation; CSS for reveal choreography; LocalStorage save; JSON import/export; Service Worker cache. Species/pack data are in site/js/game-data.js; pure game rules are in site/js/game-core.js. No Phaser dependency yet. The initial expedition is a simple team-power check with a timed combat report, not a deep battle system.

## Known limitations
- The main logic is still concentrated in site/app.js and should be extracted into pure testable modules.
- Not every approved economy rule is implemented yet: fragment overflow to Archive Data and mastery thresholds are still future work.
- Creature art is temporary and uses crops from user-generated concept boards. Some atlas tiles retain card framing.
- Ten domain tests have passed in the GitHub Actions log. Static HTML/manifest checks also pass. Pages deployment still requires manual repository Pages configuration; physical Android and full browser QA remain pending.
- The repository is private. Do not change its visibility to obtain a public preview without the owner's explicit approval.
