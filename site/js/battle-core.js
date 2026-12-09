import { calculateIncrementalRates } from "./incremental-core.js";

export const BATTLE_CONFIG = Object.freeze({
  baseEnemyHp: 620,
  enemyHpGrowth: 1.065,
  baseEnemyDps: 4,
  enemyDpsGrowth: 1.035,
  eliteEveryWaves: 5,
  bossWaves: Object.freeze([10, 25, 45]),
  bossHpMultiplier: 2.4,
  bossDpsMultiplier: 1.2,
  eliteHpMultiplier: 1.35,
  eliteDpsMultiplier: 1.18,
  baseSquadDps: 31,
  maxEventsPerCall: 10000
});

const CREATURE_STATS = Object.freeze({
  aetherfox: { attack: 14, speed: 1.25, hp: 90, role: "scout" },
  mossling: { attack: 8, speed: 0.85, hp: 115, heal: 2.8, role: "support" },
  basaltide: { attack: 9, speed: 0.72, hp: 190, mitigation: 0.18, role: "guardian" },
  emberhorn: { attack: 17, speed: 0.9, hp: 150, role: "bruiser" },
  noctyra: { attack: 12, speed: 1.05, hp: 120, control: 0.12, role: "controller" },
  solwyrm: { attack: 24, speed: 1.1, hp: 135, role: "striker" }
});

const STYLE = Object.freeze({
  Rush: { attack: 1.12, defense: 0.9, control: 0 },
  Guard: { attack: 0.96, defense: 0.72, control: 0 },
  Control: { attack: 1.02, defense: 0.92, control: 0.18 },
  Combo: { attack: 1.08, defense: 0.9, control: 0 }
});

export function createBattleState() {
  return {
    chapter: 1,
    unlockedChapters: 1,
    bossesDefeated: 0,
    enemiesDefeated: 0,
    lastOutcome: "ready",
    lastEnemy: null,
    lastFightSeconds: 0,
    lastSquadDps: 0,
    lastSquadDurability: 0,
    lastIncomingDamage: 0
  };
}

export function isValidBattleState(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  if (!Number.isInteger(value.chapter) || value.chapter < 1) return false;
  if (!Number.isInteger(value.unlockedChapters) || value.unlockedChapters < value.chapter) return false;
  if (!Number.isInteger(value.bossesDefeated) || value.bossesDefeated < 0) return false;
  if (!Number.isInteger(value.enemiesDefeated) || value.enemiesDefeated < 0) return false;
  if (!["ready", "victory", "defeat", "boss-victory"].includes(value.lastOutcome)) return false;
  if (value.lastEnemy !== null && typeof value.lastEnemy !== "string") return false;
  return ["lastFightSeconds", "lastSquadDps", "lastSquadDurability", "lastIncomingDamage"]
    .every((key) => Number.isFinite(value[key]) && value[key] >= 0);
}

function getSquadStats(team, styleName, upgrades) {
  const members = team.filter((id) => CREATURE_STATS[id]).map((id) => CREATURE_STATS[id]);
  const style = STYLE[styleName] || STYLE.Rush;
  const roles = new Set(members.map((member) => member.role));
  const comboBonus = styleName === "Combo" && roles.size === members.length && members.length === 3 ? 1.12 : 1;
  const rawDps = members.reduce((sum, member) => sum + member.attack * member.speed, 0);
  const hp = members.reduce((sum, member) => sum + member.hp, 0);
  const healing = members.reduce((sum, member) => sum + (member.heal || 0), 0);
  const mitigation = Math.min(0.65, members.reduce((sum, member) => sum + (member.mitigation || 0), 0) + (1 - style.defense));
  const control = Math.min(0.5, members.reduce((sum, member) => sum + (member.control || 0), 0) + style.control);
  const combatLevel = upgrades?.combatPower || 0;
  const upgradeMultiplier = 1 + combatLevel * 0.15;
  return {
    members: members.length,
    roles: [...roles],
    baseDps: rawDps * style.attack * comboBonus,
    dps: rawDps * style.attack * comboBonus * upgradeMultiplier,
    hp,
    healing,
    mitigation,
    control,
    durability: hp
  };
}

function getEnemy(wave, config) {
  const boss = config.bossWaves.includes(wave);
  const elite = !boss && wave % config.eliteEveryWaves === 0;
  const scale = Math.pow(config.enemyHpGrowth, wave - 1);
  const damageScale = Math.pow(config.enemyDpsGrowth, wave - 1);
  return {
    kind: boss ? "boss" : elite ? "elite" : "enemy",
    name: boss ? (wave === 10 ? "Страж Архива" : wave === 25 ? "Разломный Колосс" : "Хранитель Предела") : elite ? "Элитный разоритель" : "Разоритель",
    hp: config.baseEnemyHp * scale * (boss ? config.bossHpMultiplier : elite ? config.eliteHpMultiplier : 1),
    dps: config.baseEnemyDps * damageScale * (boss ? config.bossDpsMultiplier : elite ? config.eliteDpsMultiplier : 1)
  };
}

function getFightMetrics(incremental, enemy, squad, config) {
  const rates = calculateIncrementalRates(incremental);
  const hpMultiplier = enemy.hp / (config.baseEnemyHp * Math.pow(config.enemyHpGrowth, incremental.wave - 1));
  let fightSeconds = rates.waveDurationSeconds * (config.baseSquadDps / squad.baseDps) * hpMultiplier;
  const getDamage = (seconds) => Math.max(0, enemy.dps * (1 - squad.control) * seconds * (1 - squad.mitigation));
  const getDurability = (seconds) => squad.durability + squad.healing * seconds;
  let incomingDamage = getDamage(fightSeconds);
  let effectiveDurability = getDurability(fightSeconds);

  // Regular/elite setbacks slow the squad instead of creating a permanent softlock.
  if (enemy.kind !== "boss" && incomingDamage > effectiveDurability) {
    const pressure = incomingDamage / Math.max(1, effectiveDurability);
    fightSeconds *= 1 + Math.min(2, pressure - 1) * 0.5;
    incomingDamage = getDamage(fightSeconds);
    effectiveDurability = getDurability(fightSeconds);
  }
  return { rates, fightSeconds, incomingDamage, effectiveDurability };
}

export function getBattlePreview(incremental, battle, team, style, config = BATTLE_CONFIG) {
  const squad = getSquadStats(team, style, incremental.upgrades);
  const enemy = getEnemy(incremental.wave, config);
  const metrics = squad.baseDps > 0 ? getFightMetrics(incremental, enemy, squad, config) : { fightSeconds: 0 };
  return {
    wave: incremental.wave,
    chapter: battle.chapter,
    enemy,
    squad,
    fightSeconds: metrics.fightSeconds,
    progress: metrics.fightSeconds > 0 ? Math.min(1, incremental.waveProgressSeconds / metrics.fightSeconds) : 0
  };
}

function copyBattle(value) {
  return { ...value };
}

/**
 * Deterministic auto-battle simulation. A completed wave pays its rewards once.
 * A squad that cannot survive a full encounter stops at the current wave.
 */
export function simulateBattleProgress(incremental, battle, team, style, elapsedMs, config = BATTLE_CONFIG) {
  if (!incremental || !Number.isFinite(elapsedMs) || elapsedMs < 0) {
    throw new TypeError("Invalid battle simulation input");
  }
  if (!isValidBattleState(battle)) throw new TypeError("Invalid battle state");
  const next = { ...incremental, upgrades: { ...incremental.upgrades } };
  const nextBattle = copyBattle(battle);
  nextBattle.lastOutcome = "ready";
  const squad = getSquadStats(team, style, next.upgrades);
  let remaining = elapsedMs / 1000;
  let creditsEarned = 0;
  let masteryEarned = 0;
  let wavesCompleted = 0;
  let bossesDefeated = 0;
  let stoppedBy = "time";
  let events = 0;

  if (squad.members === 0 || squad.dps <= 0) {
    nextBattle.lastOutcome = "defeat";
    nextBattle.lastEnemy = "Нет боевого отряда";
    return { state: next, battle: nextBattle, creditsEarned, masteryEarned, wavesCompleted, bossesDefeated, stoppedBy: "empty-squad", elapsedUsedMs: 0 };
  }

  while (remaining > 1e-8) {
    events += 1;
    if (events > config.maxEventsPerCall) throw new RangeError("Battle event limit reached");
    const wave = next.wave;
    const enemy = getEnemy(wave, config);
    const metrics = getFightMetrics(next, enemy, squad, config);
    const { rates, fightSeconds, incomingDamage, effectiveDurability } = metrics;

    nextBattle.lastEnemy = enemy.name;
    nextBattle.lastFightSeconds = fightSeconds;
    nextBattle.lastSquadDps = squad.dps;
    nextBattle.lastSquadDurability = effectiveDurability;
    nextBattle.lastIncomingDamage = incomingDamage;

    if (enemy.kind === "boss" && incomingDamage > effectiveDurability) {
      nextBattle.lastOutcome = "defeat";
      stoppedBy = "boss-wall";
      break;
    }

    const remainingWave = Math.max(0, fightSeconds - next.waveProgressSeconds);
    if (remaining < remainingWave) {
      next.waveProgressSeconds += remaining;
      remaining = 0;
      stoppedBy = "incomplete-wave";
      break;
    }

    remaining -= remainingWave;
    next.waveProgressSeconds = 0;
    const rewardMultiplier = enemy.kind === "boss" ? 2 : enemy.kind === "elite" ? 1.35 : 1;
    const credits = rates.creditsPerWave * rewardMultiplier;
    const mastery = rates.masteryPerWave * rewardMultiplier;
    next.credits += credits;
    next.mastery += mastery;
    creditsEarned += credits;
    masteryEarned += mastery;
    next.wave += 1;
    next.wavesCompleted += 1;
    wavesCompleted += 1;
    nextBattle.enemiesDefeated += 1;

    if (enemy.kind === "boss") {
      nextBattle.bossesDefeated += 1;
      nextBattle.unlockedChapters = Math.max(nextBattle.unlockedChapters, nextBattle.bossesDefeated + 1);
      nextBattle.chapter = nextBattle.unlockedChapters;
      bossesDefeated += 1;
      nextBattle.lastOutcome = "boss-victory";
    } else {
      nextBattle.lastOutcome = "victory";
    }
  }

  return {
    state: next,
    battle: nextBattle,
    creditsEarned,
    masteryEarned,
    wavesCompleted,
    bossesDefeated,
    stoppedBy,
    elapsedUsedMs: elapsedMs - remaining * 1000
  };
}
