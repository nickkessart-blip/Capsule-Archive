# Playtest Guide — Capsule Archive

**Important:** this guide's detailed tab-by-tab route belongs to the legacy 0.1.x prototype. The current 0.4.1 runtime is a newer incremental/Expedition prototype; it is not yet the complete intended game.

## Preview
https://nickkessart-blip.github.io/Capsule-Archive/

Local desktop:
```bash
npm install
npm run verify
python -m http.server 8000 --directory site
``
Open http://localhost:8000, not file://. A phone on the same Wi-Fi may use the PC's LAN IP.

## Current prototype checks
1. Confirm Credits and Mastery values display.
2. Confirm automatic battle progression advances waves while the page is open.
3. Purchase each research branch and verify balances/levels.
4. Reload and verify wave, chapter and upgrades persist.
5. Close/reopen after a known interval and inspect offline progression.
6. Verify a boss gate stops progress and completed-wave rewards remain.
7. Test save export/import if available in the current UI.

## Intended-game playtest route (not yet implemented end-to-end)
Booster → transformation reveal → collection → squad of three → Arena battle → reward/development → Expedition → offline return summary.

## Report format
Device/browser, screen, exact steps, expected result, actual result and screenshot. Distinguish current prototype behavior from design expectations.