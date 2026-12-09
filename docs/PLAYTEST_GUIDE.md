# PLAYTEST GUIDE — Capsule Archive 0.6.0

## Preview
https://nickkessart-blip.github.io/Capsule-Archive/

Local desktop:
\`\`\`bash
npm install
npm run verify
python -m http.server 8000 --directory site
\`\`\`
Open http://localhost:8000, not file://. A phone on the same Wi-Fi may use the PC's LAN IP.

## Arena smoke test
1. Open the game. It should land directly on Arena, not on a resource/upgrade dashboard.
2. Confirm all three starter specimens appear: Эфирлис, Мшистик, Базальтид.
3. Start the training encounter. Confirm all three attack automatically and the Разоритель returns attacks.
4. Use Focus. Confirm the command is active and then enters cooldown.
5. Use Guard before an incoming attack. Confirm the command is active and reduces incoming pressure.
6. Confirm Guardian receives frontline attacks and Support periodically heals the most injured ally.
7. Defeat the enemy. Confirm a Victory result and 75 Credits + 8 Mastery reward.
8. Try to claim twice. Only one reward must be granted in the encounter session.
9. Switch to Squad, change a specimen, return to Arena and confirm the next encounter uses the current roster.
10. Try a specimen at rank 1/2. Confirm unlocked abilities become usable and their cooldowns appear.

## Collection and Expedition regression
- Open a capsule; confirm Credits are charged once and the result survives closing/reopening the reveal.
- Claim a new creature or duplicate; confirm Collection and Squad stay consistent.
- Raise rank with fragments; confirm new ability availability.
- Enter Expedition; confirm auto-waves/research/boss gates still operate.
- Export/import the save; confirm schema v3 and progress survive.

## Limits to record
Arena is one training enemy, has no movement/target selection and is not saved across reloads. No real Android device or weak-laptop profiling is implied by CI success.

## Report format
Device/browser, viewport, screen, exact steps, expected result, actual result, frame rate/perceived delay and screenshot. Distinguish current prototype behavior from design expectations.
