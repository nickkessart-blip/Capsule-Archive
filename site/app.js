import { species, packs, rarities } from "./js/game-data.js";
import { getNextRankCost, rankUpCreature } from "./js/collection-core.js";
import { getBattlePreview } from "./js/battle-core.js";
import {
  advanceActiveProgress, applyOfflineRewards, claimPendingReward, createInitialSave,
  getTeamPower, getUpgradeCost, migrateSave, purchaseIncrementalUpgrade,
  startPackOpening
} from "./js/game-core.js";
import {
  claimArenaReward, createArenaEncounter, isArenaSessionCompatible, startArenaEncounter, stepArenaEncounter,
  useArenaAbility, useArenaCommand
} from "./js/arena-core.js";

let state = load();
let currentFilter = "Все";
let selected = "emberhorn";
let currentScreen = "arena";
let arenaSession = restoreArenaSession() || createArenaEncounter(state.collection, state.squad, "training", state.style);
let lastArenaTick = Date.now();
let lastArenaRender = 0;
let lastArenaPersist = Date.now();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem("ca-save") || "null");
    return migrateSave(raw) || createInitialSave();
  } catch {
    return createInitialSave();
  }
}
function save() {
  state.lastSeen = Math.max(state.incremental.lastSeenAt, Date.now());
  state.incremental.lastSeenAt = state.lastSeen;
  localStorage.setItem("ca-save", JSON.stringify(state));
}
function restoreArenaSession() {
  try {
    const raw = JSON.parse(localStorage.getItem("ca-arena-session") || "null");
    return isArenaSessionCompatible(raw, state.collection, state.squad) ? raw : null;
  } catch {
    return null;
  }
}
function persistArenaSession() {
  try {
    localStorage.setItem("ca-arena-session", JSON.stringify(arenaSession));
    lastArenaPersist = Date.now();
  } catch {
    // The main collection save remains usable if browser storage is full or blocked.
  }
}
function get(id) { return species.find((creature) => creature.id === id) || null; }
function instanceById(id) { return state.collection.instances.find((instance) => instance.instanceId === id) || null; }
function instanceForSpecies(id) { return state.collection.instances.find((instance) => instance.speciesId === id) || null; }
function squadSpecies() { return state.squad.map((id) => instanceById(id)?.speciesId || null); }
function count() { return new Set(state.collection.instances.map((instance) => instance.speciesId)).size; }
function art(creature) {
  const pos = creature.visual.atlas;
  return '<div class="atlas-art" role="img" aria-label="' + creature.name + '" style="--cx:' + pos.x + '%;--cy:' + pos.y + '%"></div>';
}
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2300);
}
function formatTime(seconds) {
  const value = Math.max(0, Math.floor(seconds));
  return String(Math.floor(value / 60)).padStart(2, "0") + ":" + String(value % 60).padStart(2, "0");
}
function raritySort(rarity) { return rarities.indexOf(rarity); }

function renderHeader() {
  document.getElementById("coins").textContent = Math.floor(state.incremental.credits).toLocaleString("ru-RU");
  document.getElementById("mastery").textContent = Math.floor(state.incremental.mastery).toLocaleString("ru-RU");
  document.getElementById("level").textContent = state.level;
  document.getElementById("collection-count").textContent = count() + " / " + species.length + " ВИДОВ";
  document.getElementById("album-progress").textContent = count() + " / " + species.length + " НАЙДЕНО";
  document.getElementById("field-cost").textContent = packs.field.cost;
  document.getElementById("relic-cost").textContent = packs.relic.cost;
}
function renderHub() {
  const featuredId = state.squad.map((id) => instanceById(id)?.speciesId).find(Boolean) || "emberhorn";
  const creature = get(featuredId);
  document.getElementById("hero-art").innerHTML = creature.id === "emberhorn"
    ? '<img src="./assets/emberhorn-concept.webp" alt="Эмберхорн">'
    : art(creature);
  document.getElementById("hero-name").textContent = creature.name;
  document.getElementById("hero-rarity").textContent = creature.series.toUpperCase() + " · " + creature.rarity.toUpperCase();
  document.getElementById("archive-team").innerHTML = state.squad.map((id, index) => {
    const specimen = instanceById(id);
    const speciesData = specimen ? get(specimen.speciesId) : null;
    return '<div class="archive-member"><span class="archive-index">0' + (index + 1) + '</span><div class="archive-member-art">' + (speciesData ? art(speciesData) : "＋") + '</div><div><b>' + (speciesData ? speciesData.name : "Пустой слот") + '</b><small>' + (speciesData ? speciesData.role + " · ранг " + specimen.rank : "Добавь бойца") + '</small></div></div>';
  }).join("");
}
function renderAlbum() {
  document.getElementById("album-grid").innerHTML = species.filter((creature) =>
    currentFilter === "Все" ||
    (currentFilter === "Редкие" ? raritySort(creature.rarity) >= 2 : creature.series === currentFilter)
  ).map((creature) => {
    const specimen = instanceForSpecies(creature.id);
    const owned = Boolean(specimen);
    return '<button class="species-card ' + (!owned ? "locked" : "") + '" data-species="' + creature.id + '"><span class="species-art">' + art(creature) + '</span><span class="rarity ' + creature.rarity + '">' + creature.rarity + '</span><b>' + (owned ? creature.name : "Неизвестный вид") + '</b><small>' + (owned ? "УР. " + specimen.level + " · РАНГ " + specimen.rank : "ДАННЫЕ ЗАКРЫТЫ") + '</small></button>';
  }).join("");

  const creature = get(selected);
  const specimen = instanceForSpecies(selected);
  const detail = document.getElementById("species-detail");
  if (!specimen || !creature) {
    detail.innerHTML = '<div class="detail-locked"><span>?</span><b>Запись закрыта</b><small>Найди это существо в одной из капсул.</small></div>';
    return;
  }
  const nextCost = getNextRankCost(specimen);
  const abilities = creature.abilities.map((ability) => {
    const unlocked = specimen.unlockedAbilityIds.includes(ability.id);
    const kind = ability.kind === "passive" ? "ПАССИВНАЯ" : ability.kind === "active" ? "АКТИВНАЯ" : "УЛЬТИМЕЙТ";
    return '<div class="ability-record ' + (unlocked ? "unlocked" : "locked") + '"><span class="ability-kind">' + kind + '</span><b>' + ability.name + '</b><small>' + (unlocked ? ability.description : "Откроется на " + ability.unlockRank + " ранге") + '</small></div>';
  }).join("");
  const rankButton = nextCost === null
    ? '<button class="button-primary" disabled>МАКСИМАЛЬНЫЙ РАНГ</button>'
    : '<button class="button-primary" data-rank-up="' + specimen.instanceId + '" ' + (specimen.fragments < nextCost ? "disabled" : "") + '>ПОВЫСИТЬ РАНГ · ' + nextCost + ' ФРАГМ.</button>';
  detail.innerHTML = '<div class="detail-portrait">' + art(creature) + '</div><div class="detail-content"><div class="eyebrow">' + creature.series + ' · ' + creature.rarity + '</div><h2>' + creature.name + '</h2><p>' + creature.desc + '</p><div class="specimen-facts"><span>Уровень <b>' + specimen.level + '</b></span><span>Ранг <b>' + specimen.rank + '</b></span><span>Фрагменты <b>' + specimen.fragments + '</b></span><span>Дубликаты <b>' + specimen.duplicatesAbsorbed + '</b></span></div><div class="detail-action">' + rankButton + '</div><div class="detail-abilities"><div class="eyebrow">СПОСОБНОСТИ · ' + specimen.unlockedAbilityIds.length + '/' + creature.abilities.length + '</div>' + abilities + '</div></div>';
}
function renderTeam() {
  document.getElementById("team-grid").innerHTML = state.squad.map((instanceId, index) => {
    const specimen = instanceById(instanceId);
    const creature = specimen ? get(specimen.speciesId) : null;
    const options = state.collection.instances.map((instance) => {
      const data = get(instance.speciesId);
      return '<option value="' + instance.instanceId + '" ' + (instance.instanceId === instanceId ? "selected" : "") + '>' + (data ? data.name : instance.speciesId) + ' · Ранг ' + instance.rank + '</option>';
    }).join("");
    return '<article class="team-slot"><div class="team-slot-top"><span>БОЕВОЙ СЛОТ 0' + (index + 1) + '</span><span>' + (creature ? creature.rarity : "EMPTY") + '</span></div><div class="team-slot-art">' + (creature ? art(creature) : "＋") + '</div><h2>' + (creature ? creature.name : "Пустой слот") + '</h2><p>' + (creature ? creature.role : "Выбери бойца") + '</p><select data-slot="' + index + '"><option value="">Не выбрано</option>' + options + '</select></article>';
  }).join("");
  document.querySelectorAll("[data-style]").forEach((button) => button.classList.toggle("on", button.dataset.style === state.style));
  document.getElementById("style-desc").textContent = {
    Rush: "Натиск усиливает атаки отряда, но снижает защиту.",
    Guard: "Защита помогает пережить сильные удары.",
    Control: "Контроль снижает давление противника.",
    Combo: "Комбо усиливает команду с тремя разными ролями."
  }[state.style];
}
function renderArena() {
  const arena = arenaSession;
  const statusLabels = { ready: "ГОТОВ К ВЫЗОВУ", fighting: "БОЙ ИДЁТ", victory: "ПОБЕДА", defeat: "ПОРАЖЕНИЕ", "empty-squad": "НЕТ ОТРЯДА" };
  document.getElementById("arena-status").textContent = statusLabels[arena.status] || "АРЕНА";
  document.getElementById("arena-clock").textContent = formatTime(arena.elapsedSeconds);
  document.getElementById("arena-enemy-name").textContent = arena.enemy.name;
  document.getElementById("arena-enemy-title").textContent = arena.enemy.title;
  document.getElementById("arena-enemy-hp-text").textContent = Math.ceil(arena.enemy.hp) + " / " + arena.enemy.maxHp;
  document.getElementById("arena-enemy-hp").style.width = (100 * arena.enemy.hp / arena.enemy.maxHp) + "%";
  document.getElementById("arena-intent").textContent = arena.status !== "fighting" ? (arena.status === "victory" ? "Противник отступил" : arena.status === "defeat" ? "Отряд выведен из строя" : arena.status === "empty-squad" ? "Сначала собери команду" : "Ожидает начала боя") : arena.enemy.attackTimer < 0.8 ? "Вражеский удар готовится!" : "Атака через " + arena.enemy.attackTimer.toFixed(1) + " сек.";
  document.getElementById("arena-combatants").innerHTML = arena.team.map((fighter,index) => {
    const creature=get(fighter.speciesId), accent=creature?.visual?.c1||"#73d8ed";
    const pulseClass=fighter.hp<=0?"fallen":fighter.hitPulse>0?"taking-hit":fighter.abilityPulse>0?"ability-burst":fighter.attackPulse>0?"attacking":"";
    const hpPercent=Math.max(0,100*fighter.hp/fighter.maxHp);
    return '<article class="arena-combatant '+pulseClass+'" style="--fighter-accent:'+accent+';--unit-order:'+index+'"><div class="combatant-art">'+(creature?art(creature):"")+'</div><b>'+fighter.name+'</b><span>'+fighter.role+'</span><div class="combatant-health"><i style="width:'+hpPercent+'%"></i></div></article>';
  }).join("");
  const enemyPanel=document.querySelector(".enemy-presentation"); if(enemyPanel) enemyPanel.classList.toggle("striking",(arena.enemy.attackPulse||0)>0);
  document.getElementById("arena-team").innerHTML=arena.team.map(fighter=>{
    const hpPercent=Math.max(0,100*fighter.hp/fighter.maxHp);
    return '<article class="arena-unit '+(fighter.hp<=0?"fallen":"")+'"><div class="arena-unit-top"><span>'+fighter.role.toUpperCase()+'</span><span>R'+fighter.rank+'</span></div><div class="arena-unit-portrait">'+art(get(fighter.speciesId))+'</div><b>'+fighter.name+'</b><div class="unit-health"><span style="width:'+hpPercent+'%"></span></div><div class="unit-hp"><span>HP</span><b>'+Math.ceil(fighter.hp)+' / '+fighter.maxHp+'</b></div></article>';
  }).join("");
  document.getElementById("arena-commands").innerHTML=[["focus","НАТИСК","Урон +35% на 4 сек.","⚡"],["guard","ЗАЩИТА","Входящий урон −55%.","⬡"]].map(([id,title,copy,icon])=>{
    const command=arena.commands[id], disabled=arena.status!=="fighting"||command.cooldown>0;
    const suffix=command.cooldown>0?command.cooldown.toFixed(1)+" сек.":command.duration>0?"АКТИВНО":"ГОТОВО";
    return '<button class="command-button '+id+'" data-arena-command="'+id+'" '+(disabled?"disabled":"")+'><span class="command-icon">'+icon+'</span><span class="command-copy"><b>'+title+'</b><small>'+copy+'</small></span><span class="command-cooldown">'+suffix+'</span></button>';
  }).join("");
  document.getElementById("arena-abilities").innerHTML=arena.team.map(fighter=>{
    const creature=get(fighter.speciesId);
    return creature.abilities.filter(ability=>ability.kind!=="passive").map(ability=>{
      const unlocked=fighter.unlockedAbilityIds.includes(ability.id), cooldown=fighter.abilityCooldowns[ability.id]||0;
      const label=unlocked?(cooldown>0?cooldown.toFixed(1)+" сек.":"ИСПОЛЬЗОВАТЬ"):"ТРЕБУЕТСЯ РАНГ "+ability.unlockRank;
      return '<button class="skill-button '+(unlocked?"":"locked")+'" data-arena-ability="'+fighter.instanceId+'|'+ability.id+'" '+(!unlocked||arena.status!=="fighting"||fighter.hp<=0||cooldown>0?"disabled":"")+'><span class="skill-kind">'+(ability.kind==="ultimate"?"ULT":"ACTIVE")+'</span><b>'+ability.name+'</b><small>'+fighter.name+' · '+label+'</small></button>';
    }).join("");
  }).join("")||'<div class="muted small">Сначала добавь бойцов в команду.</div>';
  const result=document.getElementById("arena-result");
  if(arena.status==="ready") result.innerHTML='<button class="button-primary arena-main-action" data-arena-start>НАЧАТЬ БОЙ</button>';
  else if(arena.status==="empty-squad") result.innerHTML='<p>Нет доступных бойцов.</p><button class="button-primary" data-go="team">СОБРАТЬ ОТРЯД</button>';
  else if(arena.status==="victory"&&!arena.rewardClaimed) result.innerHTML='<div class="result-title victory-title">ПОБЕДА · НАГРАДА ГОТОВА</div><button class="button-primary arena-main-action" data-arena-reward>ЗАБРАТЬ · 75 ◈ + 8 ✧</button>';
  else if(arena.status==="victory") result.innerHTML='<div class="result-title victory-title">НАГРАДА ПОЛУЧЕНА</div><button class="button-secondary" data-arena-retry>СЛЕДУЮЩИЙ БОЙ</button>';
  else if(arena.status==="defeat") result.innerHTML='<div class="result-title defeat-title">ОТРЯД НЕ УДЕРЖАЛ АРЕНУ</div><button class="button-primary" data-arena-retry>ПОВТОРИТЬ БОЙ</button>';
  else result.innerHTML="";
  document.getElementById("arena-event").textContent=arena.lastEvent;
}
function renderBattle() {
  const preview=getBattlePreview(state.incremental,state.battle,squadSpecies(),state.style), progress=Math.round(preview.progress*100);
  document.getElementById("battle-chapter").textContent="ГЛАВА "+state.battle.chapter;
  document.getElementById("battle-wave").textContent=state.incremental.wave;
  document.getElementById("battle-wave-kind").textContent=preview.enemy.kind==="boss"?"БОСС · "+preview.enemy.name:preview.enemy.kind==="elite"?"ЭЛИТНЫЙ ПРОТИВНИК":"Обычный противник";
  const nextBoss=[10,25,45].find(wave=>wave>=state.incremental.wave);
  document.getElementById("battle-next-boss").textContent=nextBoss?"БОСС · ВОЛНА "+nextBoss:"РУБЕЖ ОТКРЫТ";
  document.getElementById("battle-boss-state").textContent=state.battle.lastOutcome==="defeat"?"Отряд остановлен":state.battle.bossesDefeated+" боссов побеждено";
  document.getElementById("battle-progress").style.width=progress+"%";
  document.getElementById("battle-progress-label").textContent=progress+"%";
  document.getElementById("battle-dps").textContent=preview.squad.dps.toFixed(1);
  document.getElementById("battle-durability").textContent=Math.round(preview.squad.durability+preview.squad.healing*preview.fightSeconds);
  document.getElementById("ally-fighter").innerHTML=state.squad.filter(Boolean).map((id,index)=>{
    const specimen=instanceById(id), creature=specimen?get(specimen.speciesId):null;
    return specimen&&creature?'<div class="field-hero" style="--hero-accent:'+(creature.visual?.c1||"#73d8ed")+';--unit-order:'+index+'">'+art(creature)+'<b>'+creature.name+'</b></div>':"";
  }).join("");
  const enemyCount=preview.enemy.kind==="boss"?1:preview.enemy.kind==="elite"?2:4;
  const bodies=Array.from({length:enemyCount},(_,index)=>'<span class="field-monster '+preview.enemy.kind+'" style="--monster-order:'+index+'"><i></i></span>').join("");
  document.getElementById("enemy-fighter").innerHTML='<div class="field-monster-pack '+preview.enemy.kind+'">'+bodies+'</div><b class="field-enemy-name">'+preview.enemy.name+'</b><small>'+(preview.enemy.kind==="boss"?"БОСС РУБЕЖА":preview.enemy.kind==="elite"?"ЭЛИТНАЯ ЦЕЛЬ":enemyCount+" ЦЕЛИ В ВОЛНЕ")+'</small>';
  document.getElementById("field-wave-number").textContent="ВОЛНА "+String(state.incremental.wave).padStart(3,"0");
  document.getElementById("field-wave-kind").textContent=preview.enemy.kind==="boss"?"БОСС · "+preview.enemy.name:preview.enemy.kind==="elite"?"ЭЛИТНАЯ ВОЛНА":"ОЧЕРЕДНАЯ АТАКА РАЗЛОМА";
  document.getElementById("field-progress-fill").style.width=progress+"%";
  const field=document.getElementById("battlefield");
  field.classList.toggle("boss-wave",preview.enemy.kind==="boss"); field.classList.toggle("elite-wave",preview.enemy.kind==="elite");
  document.getElementById("battle-log").textContent=state.battle.lastOutcome==="defeat"?"Отряд остановился у "+state.battle.lastEnemy+". Усиль бойцов или смени тактику.":"Автобой · "+preview.enemy.name+" · расчётное время "+Math.ceil(preview.fightSeconds)+" сек.";
}
function renderUpgrades() {
  const definitions = [
    ["combatPower", "Боевой импульс", "Сокращает время прохождения волн.", "credits"],
    ["creditYield", "Архивный сбор", "Увеличивает Credits за волну.", "credits"],
    ["masteryYield", "Глубокое изучение", "Увеличивает Mastery за волну.", "mastery"]
  ];
  document.getElementById("upgrade-grid").innerHTML = definitions.map(([id, title, description, currency]) => {
    const level = state.incremental.upgrades[id];
    const cost = getUpgradeCost(state.incremental, id);
    const balance = state.incremental[currency];
    return '<article class="upgrade-card"><small>УРОВЕНЬ ' + level + '</small><b>' + title + '</b><p>' + description + '</p><span>ЦЕНА · ' + Math.ceil(cost) + ' ' + (currency === "credits" ? "CREDITS" : "MASTERY") + '</span><button data-upgrade="' + id + '" ' + (balance < cost ? "disabled" : "") + '>УЛУЧШИТЬ</button></article>';
  }).join("");
}
function renderPending() {
  const pending = state.pending;
  document.getElementById("pending-card").innerHTML = pending
    ? '<div class="pending-notice"><div><b>Незавершённое открытие</b><small>Результат сохранён. Можно продолжить без повторной оплаты.</small></div><button class="button-primary" id="resume-reveal">ПРОДОЛЖИТЬ</button></div>'
    : "";
}
function refresh() {
  renderHeader();
  renderHub();
  renderAlbum();
  renderTeam();
  renderArena();
  renderPending();
  renderUpgrades();
  renderBattle();
}
function go(screen) {
  if (!document.getElementById("screen-" + screen)) return;
  currentScreen = screen;
  lastArenaTick = Date.now();
  document.querySelectorAll(".screen").forEach((section) => section.classList.toggle("active", section.id === "screen-" + screen));
  document.querySelectorAll("#nav button").forEach((button) => button.classList.toggle("on", button.dataset.screen === screen));
  history.replaceState(null, "", "#" + screen);
}
function resetArena() {
  arenaSession = createArenaEncounter(state.collection, state.squad, "training", state.style);
  persistArenaSession();
  renderArena();
}

document.getElementById("nav").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-screen]");
  if (button) go(button.dataset.screen);
});
document.addEventListener("click", (event) => {
  const goButton = event.target.closest("[data-go]");
  if (goButton) go(goButton.dataset.go);
  const speciesButton = event.target.closest("[data-species]");
  if (speciesButton) {
    selected = speciesButton.dataset.species;
    renderAlbum();
  }
});
document.getElementById("album-filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  currentFilter = button.dataset.filter;
  document.querySelectorAll("[data-filter]").forEach((item) => item.classList.toggle("on", item === button));
  renderAlbum();
});
document.getElementById("species-detail").addEventListener("click", (event) => {
  const button = event.target.closest("[data-rank-up]");
  if (!button) return;
  const result = rankUpCreature(state.collection, button.dataset.rankUp);
  if (!result.rankedUp) {
    showToast(result.reason === "insufficient-fragments" ? "Недостаточно фрагментов" : "Ранг не изменён");
    return;
  }
  save();
  if (arenaSession.status !== "fighting") resetArena();
  refresh();
  showToast("Ранг повышен до " + result.instance.rank);
});
document.getElementById("team-grid").addEventListener("change", (event) => {
  const select = event.target.closest("[data-slot]");
  if (!select) return;
  const instanceId = select.value;
  if (instanceId && state.squad.some((id, index) => id === instanceId && index !== Number(select.dataset.slot))) {
    showToast("Один экземпляр не может занимать два слота");
    renderTeam();
    return;
  }
  state.squad[Number(select.dataset.slot)] = instanceId || null;
  save();
  resetArena();
  refresh();
});
document.getElementById("style-row").addEventListener("click", (event) => {
  const button = event.target.closest("[data-style]");
  if (!button) return;
  state.style = button.dataset.style;
  save();
  if (arenaSession.status !== "fighting") resetArena();
  renderTeam();
  renderBattle();
});

document.getElementById("arena-result").addEventListener("click", (event) => {
  if (event.target.closest("[data-arena-start]")) {
    if (!startArenaEncounter(arenaSession)) showToast("Не удалось начать бой");
    lastArenaTick = Date.now();
    persistArenaSession();
    renderArena();
  } else if (event.target.closest("[data-arena-retry]")) {
    resetArena();
  } else if (event.target.closest("[data-arena-reward]")) {
    const reward = claimArenaReward(state, arenaSession);
    if (reward.claimed) {
      save();
      persistArenaSession();
      renderHeader();
      renderArena();
      showToast("Награда получена: +" + reward.credits + " Credits · +" + reward.mastery + " Mastery");
    }
  }
});
document.getElementById("arena-commands").addEventListener("click", (event) => {
  const button = event.target.closest("[data-arena-command]");
  if (!button) return;
  const result = useArenaCommand(arenaSession, button.dataset.arenaCommand);
  if (!result.used) showToast(result.reason === "cooldown" ? "Команда перезаряжается" : "Команда недоступна");
  else persistArenaSession();
  renderArena();
});
document.getElementById("arena-abilities").addEventListener("click", (event) => {
  const button = event.target.closest("[data-arena-ability]");
  if (!button) return;
  const [instanceId, abilityId] = button.dataset.arenaAbility.split("|");
  const result = useArenaAbility(arenaSession, instanceId, abilityId);
  if (!result.used) showToast(result.reason === "cooldown" ? "Способность перезаряжается" : "Способность пока закрыта");
  else persistArenaSession();
  renderArena();
});

function createPack(kind) {
  if (state.pending) {
    openReveal();
    return;
  }
  const result = startPackOpening(state, kind);
  if (!result.started) {
    showToast(result.reason === "insufficient-credits" ? "Недостаточно Credits" : "Сначала заверши текущее открытие");
    return;
  }
  save();
  renderHeader();
  renderPending();
  openReveal();
}
document.querySelectorAll("[data-pack]").forEach((button) => button.addEventListener("click", () => createPack(button.dataset.pack)));
function openReveal() {
  const pending = state.pending;
  if (!pending) return;
  const creature = get(pending.id);
  if (!creature) return;
  document.getElementById("reveal-modal").classList.add("open");
  document.getElementById("reveal-heading").textContent = "Капсула обнаружена";
  document.getElementById("reveal-name").textContent = creature.name;
  document.getElementById("reveal-rarity").textContent = creature.rarity.toUpperCase();
  document.getElementById("reveal-rarity").className = "rarity " + creature.rarity;
  document.getElementById("reveal-copy").textContent = pending.duplicate ? "Дубликат найденного вида. Он превратится в фрагменты развития." : creature.desc;
  const transformation=creature.transformation||{};
  document.getElementById("reveal-sealed").textContent=(transformation.sealedForm||"Запечатанная капсула").toUpperCase();
  document.getElementById("reveal-active").textContent=(transformation.activeForm||creature.name).toUpperCase();
  const colors=creature.visual||{};
  document.getElementById("reveal-modal").style.setProperty("--creature-primary",colors.c1||"#73d8ed");
  document.getElementById("reveal-modal").style.setProperty("--creature-secondary",colors.c2||"#d6eeff");
  document.getElementById("reveal-creature").innerHTML=art(creature);
  ["shell-left", "shell-right", "reveal-core", "reveal-creature"].forEach((id) => {
    const element = document.getElementById(id);
    element.className = element.className.replace(" open", "").replace(" show", "");
  });
  void document.getElementById("reveal-core").offsetWidth;
  window.setTimeout(() => {
    document.getElementById("shell-left").classList.add("open");
    document.getElementById("shell-right").classList.add("open");
    document.getElementById("reveal-core").classList.add("show");
  }, 450);
  window.setTimeout(() => document.getElementById("reveal-creature").classList.add("show"), 850);
}
document.getElementById("close-reveal").addEventListener("click", () => document.getElementById("reveal-modal").classList.remove("open"));
document.getElementById("claim-reveal").addEventListener("click", () => {
  const result = claimPendingReward(state);
  if (!result.claimed) return;
  if (!result.duplicate) selected = result.id;
  save();
  document.getElementById("reveal-modal").classList.remove("open");
  resetArena();
  refresh();
  showToast(result.duplicate ? "Дубликат стал фрагментами бойца" : "Новый боец добавлен в коллекцию");
});
document.getElementById("pending-card").addEventListener("click", (event) => {
  if (event.target.closest("#resume-reveal")) openReveal();
});

document.getElementById("upgrade-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-upgrade]");
  if (!button) return;
  const result = purchaseIncrementalUpgrade(state.incremental, button.dataset.upgrade);
  if (!result.purchased) {
    showToast("Недостаточно " + (result.currency === "credits" ? "Credits" : "Mastery"));
    return;
  }
  state.incremental = result.state;
  save();
  renderHeader();
  renderUpgrades();
  renderBattle();
  showToast("Исследование улучшено");
});
document.getElementById("export-save").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "capsule-archive-save.json";
  link.click();
  URL.revokeObjectURL(url);
});
document.getElementById("import-save").addEventListener("click", () => document.getElementById("import-file").click());
document.getElementById("import-file").addEventListener("change", async (event) => {
  try {
    const file = event.target.files?.[0];
    if (!file) return;
    const imported = migrateSave(JSON.parse(await file.text()));
    if (!imported) throw new Error("Invalid save");
    state = imported;
    save();
    resetArena();
    refresh();
    showToast("Сохранение импортировано");
  } catch {
    showToast("Файл сохранения не распознан");
  }
});
document.getElementById("reset-save").addEventListener("click", () => {
  if (!window.confirm("Удалить весь локальный прогресс?")) return;
  state = createInitialSave();
  save();
  resetArena();
  refresh();
  showToast("Архив создан заново");
});

const offline = applyOfflineRewards(state, Date.now());
if (offline.credits || offline.waves || offline.bosses) {
  showToast("Экспедиция: +" + Math.floor(offline.credits) + " Credits · +" + Math.floor(offline.mastery) + " Mastery · " + offline.waves + " волн");
}
save();
persistArenaSession();
refresh();
history.replaceState(null, "", "#arena");
let activeCheckpoint = Date.now();
window.setInterval(() => {
  const now = Date.now();
  const elapsed = Math.max(0, Math.min(8 * 60 * 60 * 1000, now - activeCheckpoint));
  activeCheckpoint = now;
  if (elapsed > 0) {
    const result = advanceActiveProgress(state, elapsed);
    renderHeader();
    renderUpgrades();
    renderBattle();
    if (result.bossesDefeated > 0) showToast("Экспедиция: босс побеждён · открыта глава " + state.battle.chapter);
    save();
  }
}, 5000);
window.setInterval(() => {
  if (currentScreen !== "arena" || arenaSession.status !== "fighting") {
    lastArenaTick = Date.now();
    return;
  }
  const now = Date.now();
  const delta = Math.min(0.25, Math.max(0, (now - lastArenaTick) / 1000));
  lastArenaTick = now;
  if (delta <= 0) return;
  const previousStatus = arenaSession.status;
  stepArenaEncounter(arenaSession, delta);
  if (arenaSession.status !== previousStatus || now - lastArenaPersist >= 1000) persistArenaSession();
  if (now - lastArenaRender >= 180) {
    renderArena();
    lastArenaRender = now;
  }
}, 100);
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
