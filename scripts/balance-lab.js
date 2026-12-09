import { createBattleState, simulateBattleProgress } from "../site/js/battle-core.js";
import { createIncrementalState, purchaseIncrementalUpgrade } from "../site/js/incremental-core.js";

const TEAM = ["aetherfox", "mossling", "basaltide"];
const cohorts = [
  ["Active 5m", 5 * 60_000],
  ["Active 15m", 15 * 60_000],
  ["Active 30m", 30 * 60_000],
  ["Active 60m", 60 * 60_000],
  ["Offline 1h", 60 * 60_000],
  ["Offline 4h", 4 * 60 * 60_000],
  ["Offline 8h", 8 * 60 * 60_000]
];

function runCohort(label, elapsedMs, strategy = null) {
  let state = createIncrementalState(0);
  let battle = createBattleState();
  let remaining = elapsedMs;
  const step = strategy ? 60_000 : elapsedMs;
  while (remaining > 0) {
    const duration = Math.min(step, remaining);
    const result = simulateBattleProgress(state, battle, TEAM, "Rush", duration);
    state = result.state;
    battle = result.battle;
    remaining -= duration;
    let purchasedAny = false;
    if (strategy) {
      for (const id of strategy) {
        let purchase = purchaseIncrementalUpgrade(state, id);
        while (purchase.purchased) {
          state = purchase.state;
          purchasedAny = true;
          purchase = purchaseIncrementalUpgrade(state, id);
        }
      }
    }
    if ((result.stoppedBy === "boss-wall" || result.stoppedBy === "squad-defeated" || result.stoppedBy === "empty-squad") && !purchasedAny) break;
  }
  return {
    cohort: label,
    wave: state.wave,
    bosses: battle.bossesDefeated,
    credits: Math.floor(state.credits),
    mastery: Math.floor(state.mastery),
    combat: state.upgrades.combatPower,
    credit: state.upgrades.creditYield,
    research: state.upgrades.masteryYield,
    stopped: battle.lastOutcome === "defeat" ? "boss/squad wall" : "time"
  };
}

const rows = cohorts.map(([label, elapsed]) => runCohort(label, elapsed));
rows.push(runCohort("Active 60m · combat-first", 60 * 60_000, ["combatPower", "creditYield", "masteryYield"]));
rows.push(runCohort("Active 60m · economy-first", 60 * 60_000, ["creditYield", "masteryYield", "combatPower"]));

console.log("Capsule Archive deterministic balance lab");
console.log("Starter squad: Aetherfox / Mossling / Basaltide · Rush · no random rolls");
console.table(rows);
