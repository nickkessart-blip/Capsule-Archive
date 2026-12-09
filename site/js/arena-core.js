import { getCreatureDefinition, getCreatureCombatProfile } from "./creature-data.js";

export const ARENA_ENCOUNTERS = Object.freeze({
  training: Object.freeze({
    id: "training",
    name: "Разоритель",
    title: "Нарушитель границы",
    description: "Первый противник Архива. Проверка слаженности отряда.",
    hp: 360,
    attack: 14,
    attackInterval: 2.25,
    rewards: Object.freeze({ credits: 75, mastery: 8 })
  })
});

function createFighter(instance, definition, index, attackMultiplier = 1) {
  const profile = getCreatureCombatProfile(instance.speciesId);
  return {
    instanceId: instance.instanceId,
    speciesId: instance.speciesId,
    name: definition.name,
    role: definition.role,
    roleId: definition.roleId,
    rarity: definition.rarity,
    rank: instance.rank,
    unlockedAbilityIds: [...instance.unlockedAbilityIds],
    maxHp: profile.hp,
    hp: profile.hp,
    attack: profile.attack * attackMultiplier,
    speed: profile.speed,
    healing: profile.heal,
    mitigation: profile.mitigation,
    attackInterval: 1 / Math.max(0.35, profile.speed),
    attackTimer: 0.45 + index * 0.12,
    supportTimer: 1.7,
    abilityCooldowns: {},
    attackPulse: 0,
    hitPulse: 0,
    abilityPulse: 0
  };
}

export function createArenaEncounter(collection, squad, encounterId = "training", styleName = "Rush") {
  const encounter = ARENA_ENCOUNTERS[encounterId];
  if (!encounter) throw new RangeError("Unknown Arena encounter: " + encounterId);
  if (!Array.isArray(squad)) throw new TypeError("Arena squad must be an array");

  const styles = {
    Rush: { attack: 1.12, enemyDamage: 0.9, enemyTempo: 1 },
    Guard: { attack: 0.96, enemyDamage: 0.72, enemyTempo: 1 },
    Control: { attack: 1.02, enemyDamage: 0.9, enemyTempo: 1.15 },
    Combo: { attack: 1.08, enemyDamage: 0.9, enemyTempo: 1 }
  };
  const style = styles[styleName] || styles.Rush;
  const squadIds = squad.filter(Boolean);
  const roleIds = squadIds.map((instanceId) => collection?.instances?.find((item) => item.instanceId === instanceId)?.speciesId)
    .filter(Boolean).map((speciesId) => getCreatureDefinition(speciesId)?.roleId).filter(Boolean);
  const comboBonus = styleName === "Combo" && roleIds.length === 3 && new Set(roleIds).size === 3 ? 1.12 : 1;
  const members = squad
    .filter(Boolean)
    .map((instanceId, index) => {
      const instance = collection?.instances?.find((item) => item.instanceId === instanceId);
      if (!instance) return null;
      const definition = getCreatureDefinition(instance.speciesId);
      return definition ? createFighter(instance, definition, index, style.attack * comboBonus) : null;
    })
    .filter(Boolean);

  return {
    encounterId,
    style: styleName,
    status: members.length ? "ready" : "empty-squad",
    elapsedSeconds: 0,
    team: members,
    enemy: {
      id: encounter.id,
      name: encounter.name,
      title: encounter.title,
      description: encounter.description,
      maxHp: encounter.hp,
      hp: encounter.hp,
      attack: encounter.attack * style.enemyDamage,
      attackInterval: encounter.attackInterval * style.enemyTempo,
      attackTimer: 2.4,
      attackPulse: 0
    },
    commands: {
      focus: { cooldown: 0, duration: 0 },
      guard: { cooldown: 0, duration: 0 }
    },
    shield: 0,
    supportHealTimer: 1.7,
    lastEvent: "Отряд готов к вызову.",
    rewards: { ...encounter.rewards },
    rewardClaimed: false
  };
}

export function startArenaEncounter(state) {
  if (!state || state.status !== "ready") return false;
  if (!state.team.length) {
    state.status = "empty-squad";
    return false;
  }
  state.status = "fighting";
  state.lastEvent = "Бой начался. Выбирай момент для тактических команд.";
  return true;
}

function finishEncounter(state) {
  if (state.enemy.hp <= 0) {
    state.enemy.hp = 0;
    state.status = "victory";
    state.lastEvent = "Победа! Разоритель отступил.";
    return;
  }
  if (state.team.every((fighter) => fighter.hp <= 0)) {
    state.team.forEach((fighter) => { fighter.hp = 0; });
    state.status = "defeat";
    state.lastEvent = "Отряд выведен из строя. Пересобери команду и попробуй снова.";
  }
}

function lowestHealthMember(team) {
  return team
    .filter((fighter) => fighter.hp > 0 && fighter.hp < fighter.maxHp)
    .sort((a, b) => (a.hp / a.maxHp) - (b.hp / b.maxHp))[0] || null;
}

function performEnemyAttack(state) {
  const alive = state.team.filter((fighter) => fighter.hp > 0);
  if (!alive.length) return;
  const guardian = alive.find((fighter) => fighter.roleId === "guardian");
  const target = guardian || alive.reduce((lowest, fighter) =>
    fighter.hp / fighter.maxHp < lowest.hp / lowest.maxHp ? fighter : lowest
  );
  let damage = state.enemy.attack;
  if (state.commands.guard.duration > 0) damage *= 0.45;
  if (target.roleId === "guardian") damage *= 1 - target.mitigation;
  const absorbed = Math.min(state.shield, damage);
  state.shield -= absorbed;
  damage = Math.max(0, Math.round(damage - absorbed));
  target.hp = Math.max(0, target.hp - damage);
  target.hitPulse = 0.42;
  state.enemy.attackPulse = 0.42;
  state.lastEvent = target.hp > 0
    ? state.enemy.name + " атакует " + target.name + " · -" + damage + " HP."
    : target.name + " выведен из строя!";
}

export function stepArenaEncounter(state, deltaSeconds) {
  if (!state || state.status !== "fighting") return state;
  if (!Number.isFinite(deltaSeconds) || deltaSeconds < 0) {
    throw new TypeError("Arena delta must be a non-negative number");
  }
  const delta = Math.min(1, deltaSeconds);
  if (delta <= 0) return state;

  state.elapsedSeconds += delta;
  state.enemy.attackPulse = Math.max(0, (state.enemy.attackPulse || 0) - delta);
  for (const command of Object.values(state.commands)) {
    command.cooldown = Math.max(0, command.cooldown - delta);
    command.duration = Math.max(0, command.duration - delta);
  }
  for (const fighter of state.team) {
    fighter.attackPulse = Math.max(0, (fighter.attackPulse || 0) - delta);
    fighter.hitPulse = Math.max(0, (fighter.hitPulse || 0) - delta);
    fighter.abilityPulse = Math.max(0, (fighter.abilityPulse || 0) - delta);
    for (const abilityId of Object.keys(fighter.abilityCooldowns)) {
      fighter.abilityCooldowns[abilityId] = Math.max(0, fighter.abilityCooldowns[abilityId] - delta);
    }
    if (fighter.hp <= 0) continue;
    fighter.attackTimer -= delta;
    while (fighter.attackTimer <= 0 && state.enemy.hp > 0) {
      let damage = fighter.attack * (state.commands.focus.duration > 0 ? 1.35 : 1);
      damage = Math.max(1, Math.round(damage));
      state.enemy.hp = Math.max(0, state.enemy.hp - damage);
      fighter.attackPulse = 0.38;
      fighter.attackTimer += fighter.attackInterval;
      if (state.enemy.hp === 0) break;
    }
  }

  if (state.enemy.hp > 0) {
    state.supportHealTimer -= delta;
    while (state.supportHealTimer <= 0) {
      const support = state.team.find((fighter) => fighter.hp > 0 && fighter.healing > 0);
      const target = lowestHealthMember(state.team);
      if (support && target) {
        const amount = Math.max(1, Math.round(support.healing * 2.4));
        target.hp = Math.min(target.maxHp, target.hp + amount);
      }
      state.supportHealTimer += 1.7;
    }

    state.enemy.attackTimer -= delta;
    while (state.enemy.attackTimer <= 0 && state.enemy.hp > 0) {
      performEnemyAttack(state);
      state.enemy.attackTimer += state.enemy.attackInterval;
    }
  }

  finishEncounter(state);
  return state;
}

export function useArenaCommand(state, commandId) {
  if (!state || state.status !== "fighting") return { used: false, reason: "not-fighting" };
  const command = state.commands[commandId];
  if (!command) return { used: false, reason: "unknown-command" };
  if (command.cooldown > 0) return { used: false, reason: "cooldown" };

  if (commandId === "focus") {
    command.cooldown = 11;
    command.duration = 4;
    state.lastEvent = "НАТИСК! Следующие атаки отряда усилены.";
  } else {
    command.cooldown = 14;
    command.duration = 3.5;
    state.lastEvent = "ЗАЩИТА! Отряд готовится принять удар.";
  }
  return { used: true, command: commandId };
}

export function useArenaAbility(state, instanceId, abilityId) {
  if (!state || state.status !== "fighting") return { used: false, reason: "not-fighting" };
  const fighter = state.team.find((member) => member.instanceId === instanceId);
  if (!fighter || fighter.hp <= 0) return { used: false, reason: "fighter-unavailable" };
  const definition = getCreatureDefinition(fighter.speciesId);
  const ability = definition?.abilities.find((entry) => entry.id === abilityId);
  if (!ability || !fighter.unlockedAbilityIds.includes(abilityId)) {
    return { used: false, reason: "locked" };
  }
  if ((fighter.abilityCooldowns[abilityId] || 0) > 0) return { used: false, reason: "cooldown" };

  const ultimate = ability.kind === "ultimate";
  fighter.abilityPulse = 0.62;
  const multiplier = ultimate ? 6.2 : 4.1;
  if (fighter.roleId === "support") {
    const ratio = ultimate ? 0.38 : 0.23;
    let healed = 0;
    for (const member of state.team) {
      if (member.hp <= 0) continue;
      const before = member.hp;
      member.hp = Math.min(member.maxHp, member.hp + Math.round(member.maxHp * ratio));
      healed += member.hp - before;
    }
    state.lastEvent = ability.name + " · восстановлено " + healed + " HP отряду.";
  } else if (fighter.roleId === "guardian") {
    const teamMaxHp = state.team.reduce((sum, member) => sum + member.maxHp, 0);
    state.shield += Math.round(teamMaxHp * (ultimate ? 0.34 : 0.2));
    state.commands.guard.duration = Math.max(state.commands.guard.duration, ultimate ? 5 : 3.5);
    state.lastEvent = ability.name + " · создан защитный барьер.";
  } else {
    let damage = Math.round(fighter.attack * multiplier + (ultimate ? 42 : 18));
    if (fighter.roleId === "controller") {
      damage = Math.round(damage * 0.85);
      state.enemy.attackTimer += ultimate ? 2.8 : 1.7;
    } else if (fighter.roleId === "bruiser") {
      state.enemy.attackTimer += ultimate ? 1.4 : 0.8;
    }
    state.enemy.hp = Math.max(0, state.enemy.hp - damage);
    state.lastEvent = ability.name + " · " + damage + " урона.";
  }

  fighter.abilityCooldowns[abilityId] = ability.cooldownSeconds || (ultimate ? 34 : 14);
  finishEncounter(state);
  return { used: true, abilityId, kind: ability.kind };
}

export function claimArenaReward(save, encounterState) {
  if (!encounterState || encounterState.status !== "victory") {
    return { claimed: false, reason: "no-victory" };
  }
  if (encounterState.rewardClaimed) return { claimed: false, reason: "already-claimed" };
  save.incremental.credits += encounterState.rewards.credits;
  save.incremental.mastery += encounterState.rewards.mastery;
  encounterState.rewardClaimed = true;
  return { claimed: true, ...encounterState.rewards };
}


export function isArenaSessionCompatible(session, collection, squad) {
  if (!session || typeof session !== "object") return false;
  const statuses = ["ready", "fighting", "victory", "defeat", "empty-squad"];
  if (!statuses.includes(session.status) || session.encounterId !== "training") return false;
  if (!Array.isArray(session.team) || !session.enemy || !session.commands) return false;
  const expectedIds = (Array.isArray(squad) ? squad : []).filter(Boolean);
  const actualIds = session.team.map((fighter) => fighter?.instanceId);
  if (expectedIds.length !== actualIds.length || expectedIds.some((id, index) => id !== actualIds[index])) return false;
  if (session.team.some((fighter) => !collection?.instances?.some((item) => item.instanceId === fighter.instanceId && item.speciesId === fighter.speciesId))) return false;
  if (!Number.isFinite(session.enemy.hp) || !Number.isFinite(session.enemy.maxHp) || session.enemy.maxHp <= 0) return false;
  if (session.enemy.hp < 0 || session.enemy.hp > session.enemy.maxHp) return false;
  if (!Number.isFinite(session.elapsedSeconds) || session.elapsedSeconds < 0) return false;
  if (typeof session.rewardClaimed !== "boolean" || !session.rewards) return false;
  return ["focus", "guard"].every((id) =>
    Number.isFinite(session.commands[id]?.cooldown) &&
    Number.isFinite(session.commands[id]?.duration)
  );
}
