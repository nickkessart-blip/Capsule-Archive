/**
 * Incremental progression primitives for Capsule Archive 0.2.
 * This module is deliberately renderer- and UI-independent.
 * It is a tested foundation, not yet wired into the legacy 0.1.1 screens.
 */
export const DEFAULT_INCREMENTAL_CONFIG = Object.freeze({
  offlineCapMs: 8 * 60 * 60 * 1000,
  baseWaveSeconds: 20,
  waveDifficultyGrowth: 1.065,
  baseCreditsPerWave: 18,
  creditsRewardGrowth: 1.08,
  baseMasteryPerWave: 2,
  masteryRewardGrowth: 1.035,
  maxSimulationSteps: 100_000,
  upgrades: Object.freeze({
    combatPower: Object.freeze({ currency: "credits", baseCost: 40, costGrowth: 1.18, waveSpeedBonus: 0.15 }),
    creditYield: Object.freeze({ currency: "credits", baseCost: 60, costGrowth: 1.2, rewardBonus: 0.15 }),
    masteryYield: Object.freeze({ currency: "mastery", baseCost: 10, costGrowth: 1.22, rewardBonus: 0.12 })
  })
});

const UPGRADE_KEYS = Object.keys(DEFAULT_INCREMENTAL_CONFIG.upgrades);
const EPSILON = 1e-9;

export function createIncrementalState(now = Date.now()) {
  if (!Number.isFinite(now) || now < 0) {
    throw new RangeError("Initial timestamp must be a non-negative finite number");
  }

  return {
    version: 1,
    credits: 0,
    mastery: 0,
    wave: 1,
    waveProgressSeconds: 0,
    wavesCompleted: 0,
    lastSeenAt: now,
    upgrades: {
      combatPower: 0,
      creditYield: 0,
      masteryYield: 0
    }
  };
}

export function isValidIncrementalState(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  if (value.version !== 1) return false;
  if (!Number.isFinite(value.credits) || value.credits < 0) return false;
  if (!Number.isFinite(value.mastery) || value.mastery < 0) return false;
  if (!Number.isInteger(value.wave) || value.wave < 1) return false;
  if (!Number.isFinite(value.waveProgressSeconds) || value.waveProgressSeconds < 0) return false;
  if (!Number.isInteger(value.wavesCompleted) || value.wavesCompleted < 0) return false;
  if (!Number.isFinite(value.lastSeenAt) || value.lastSeenAt < 0) return false;
  if (!value.upgrades || typeof value.upgrades !== "object" || Array.isArray(value.upgrades)) return false;

  return UPGRADE_KEYS.every((key) =>
    Number.isInteger(value.upgrades[key]) && value.upgrades[key] >= 0
  );
}

function assertValidState(state) {
  if (!isValidIncrementalState(state)) {
    throw new TypeError("Invalid incremental state");
  }
}

function copyState(state) {
  return { ...state, upgrades: { ...state.upgrades } };
}

export function getUpgradeCost(state, upgradeId, config = DEFAULT_INCREMENTAL_CONFIG) {
  assertValidState(state);
  const definition = config.upgrades?.[upgradeId];
  if (!definition) throw new RangeError("Unknown upgrade: " + upgradeId);

  const cost = Math.ceil(definition.baseCost * Math.pow(definition.costGrowth, state.upgrades[upgradeId]));
  if (!Number.isFinite(cost) || cost < 0) {
    throw new RangeError("Upgrade cost exceeds the supported numeric range");
  }
  return cost;
}

export function calculateIncrementalRates(state, config = DEFAULT_INCREMENTAL_CONFIG) {
  assertValidState(state);

  const combat = config.upgrades.combatPower;
  const credit = config.upgrades.creditYield;
  const mastery = config.upgrades.masteryYield;
  const combatMultiplier = 1 + state.upgrades.combatPower * combat.waveSpeedBonus;
  const creditMultiplier = 1 + state.upgrades.creditYield * credit.rewardBonus;
  const masteryMultiplier = 1 + state.upgrades.masteryYield * mastery.rewardBonus;
  const difficultyMultiplier = Math.pow(config.waveDifficultyGrowth, state.wave - 1);
  const waveDurationSeconds = config.baseWaveSeconds * difficultyMultiplier / combatMultiplier;
  const creditsPerWave = config.baseCreditsPerWave
    * Math.pow(config.creditsRewardGrowth, state.wave - 1)
    * creditMultiplier;
  const masteryPerWave = config.baseMasteryPerWave
    * Math.pow(config.masteryRewardGrowth, state.wave - 1)
    * masteryMultiplier;

  if (![waveDurationSeconds, creditsPerWave, masteryPerWave].every(Number.isFinite)
      || waveDurationSeconds <= 0) {
    throw new RangeError("Incremental rates exceed the supported numeric range");
  }

  return {
    waveDurationSeconds,
    secondsToNextWave: Math.max(0, waveDurationSeconds - state.waveProgressSeconds),
    creditsPerSecond: creditsPerWave / waveDurationSeconds,
    creditsPerWave,
    masteryPerWave,
    combatMultiplier,
    creditMultiplier,
    masteryMultiplier
  };
}

export function simulateIncrementalProgress(state, elapsedMs, config = DEFAULT_INCREMENTAL_CONFIG) {
  assertValidState(state);
  if (!Number.isFinite(elapsedMs) || elapsedMs < 0) {
    throw new RangeError("Elapsed time must be a non-negative finite number");
  }

  const next = copyState(state);
  let remainingSeconds = elapsedMs / 1000;
  let creditsEarned = 0;
  let masteryEarned = 0;
  let wavesCompleted = 0;
  let steps = 0;

  while (remainingSeconds > EPSILON) {
    steps += 1;
    if (steps > config.maxSimulationSteps) {
      throw new RangeError("Simulation step limit reached; check elapsed time or progression config");
    }

    const rates = calculateIncrementalRates(next, config);
    const timeToClear = Math.max(EPSILON, rates.waveDurationSeconds - next.waveProgressSeconds);
    const stepSeconds = Math.min(remainingSeconds, timeToClear);
    const credits = rates.creditsPerSecond * stepSeconds;

    next.credits += credits;
    creditsEarned += credits;
    next.waveProgressSeconds += stepSeconds;
    remainingSeconds -= stepSeconds;

    if (next.waveProgressSeconds + EPSILON >= rates.waveDurationSeconds) {
      next.waveProgressSeconds = 0;
      next.mastery += rates.masteryPerWave;
      masteryEarned += rates.masteryPerWave;
      next.wave += 1;
      next.wavesCompleted += 1;
      wavesCompleted += 1;
    }
  }

  return { state: next, creditsEarned, masteryEarned, wavesCompleted };
}

export function purchaseIncrementalUpgrade(state, upgradeId, config = DEFAULT_INCREMENTAL_CONFIG) {
  const cost = getUpgradeCost(state, upgradeId, config);
  const definition = config.upgrades[upgradeId];
  const currency = definition.currency;
  if (!Object.hasOwn(state, currency)) throw new TypeError("Upgrade currency is not present in the state");
  if (state[currency] + EPSILON < cost) {
    return { purchased: false, reason: "insufficient-" + currency, currency, cost, state: copyState(state) };
  }

  const next = copyState(state);
  next[currency] = Math.max(0, next[currency] - cost);
  next.upgrades[upgradeId] += 1;
  return { purchased: true, reason: null, currency, cost, state: next };
}

export function applyOfflineProgress(state, now = Date.now(), config = DEFAULT_INCREMENTAL_CONFIG) {
  assertValidState(state);
  if (!Number.isFinite(now) || now < 0) {
    throw new RangeError("Current timestamp must be a non-negative finite number");
  }

  const previousTimestamp = state.lastSeenAt;
  const rawElapsedMs = Math.max(0, now - previousTimestamp);
  const elapsedMs = Math.min(config.offlineCapMs, rawElapsedMs);
  const result = simulateIncrementalProgress(state, elapsedMs, config);
  result.state.lastSeenAt = Math.max(previousTimestamp, now);

  return {
    ...result,
    elapsedMs,
    rawElapsedMs,
    capped: rawElapsedMs > config.offlineCapMs,
    clockMovedBackwards: now < previousTimestamp
  };
}
