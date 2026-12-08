# Playtest Guide — Capsule Archive 0.1.0

## Access
Expected Pages URL: https://nickkessart-blip.github.io/Capsule-Archive/ . Use it only after the repository owner enables Settings → Pages → Source: GitHub Actions and the GitHub Actions run succeeds. The latest attempt failed because the integration could not create the Pages site automatically.

For local desktop preview from the repository root:
python -m http.server 8000 --directory site
Open http://localhost:8000. A phone on the same Wi-Fi can use http://<PC-LAN-IP>:8000. Do not use file://.

## Test route
1. Open Archive. Confirm Brawler profile, level, balances, featured creature and collection progress.
2. Open Album. Switch All, Wild Nature, Ancient Forces and Rare. Select each owned and locked card.
3. Open Boosters. Check costs and published odds. Open Field Pack and let both shell halves rotate out. Claim the revealed creature.
4. Buy another pack, close the reveal before claiming, return to Boosters and press Continue. The same reward should remain pending. Repeat after reloading the page.
5. Open Team. Change a creature slot and confirm duplicate assignment to a second slot is rejected. Test Rush, Guard, Control and Combo.
6. Open Expeditions. Start a run and confirm the result awards coins and XP. Repeat after changing the team/style.
7. Reload. Verify collection, balances and roster persist.
8. Open Settings from the profile gear. Export JSON, import a known-good backup, then verify reset has a confirmation.
9. On Android portrait mode verify no horizontal overflow, readable controls, tab reachability, scroll and reveal modal layout.
10. After first online launch, enable airplane mode and reload to verify the cached shell, script and images load.

## Report format
Device/browser, screen, exact steps, expected result, actual result and screenshot. Do not send a save file unless needed to reproduce a bug.
