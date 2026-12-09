# BATTLE MODES SPEC — shared combat, two experiences
**Статус:** целевая архитектура; Arena не реализована.

## Решение
Одна игра с двумя режимами на общей коллекции:
- Arena / Direct Battles — активные короткие битвы.
- Expedition / Auto Defense — автоматические волны и долгосрочная прогрессия.

## Arena
Игрок выбирает команду и подготовку, видит условия боя, принимает осмысленные решения, использует способности/протоколы и получает награды. Не фиксировать сложный action control без проверки. Прототипировать: (1) тактические команды/кулдауны, (2) полуавтоматический бой с ручными способностями, (3) прямое управление. Выбрать по удовольствию, читаемости, мобильности и стоимости.

## Expedition
Текущий 0.4.1 simulator — техническая основа: auto-waves, Credits/Mastery, элиты/боссы, boss gates, offline progress и будущая автоматизация. Он агрегированный, не является полноценной боевой сценой.

## Shared model
CreatureDefinition: id, species, rarity, role, baseStats, abilities, tags, transformation, visual refs.
CreatureInstance: instanceId, level, rank, xp, fragments, unlocked abilities, acquisition history.
Оба режима используют одну базовую силу существа. Arena добавляет encounter/tactical rules; Expedition — DPS/survival/wave/economy rules. Не заводить отдельные несовместимые значения power.

## Rewards
Arena — победы, первые прохождения, испытания и ограниченные mastery milestones. Expedition — повторяемый ресурсный поток, wave milestones и боссы. Не допускать, чтобы один режим был обязательной гриндилкой, а второй — бесполезным.

## MVP validation
Бустер → reveal → коллекция → команда из трёх → короткая Arena-битва → награда/развитие → Expedition → offline summary. Показать, что тот же боец значим в обоих режимах.
PvP, кооператив, trading, matchmaking, MMO, сложная физика и runtime 3D не входят.