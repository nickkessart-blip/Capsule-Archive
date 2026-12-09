# BATTLE MODES SPEC — shared combat, two experiences
Статус: Arena pilot 0.6.1 + Expedition aggregate simulator с визуальным полем обороны.

## Решение
Одна игра с двумя режимами:
- Arena / Direct Battles — активные короткие битвы.
- Expedition / Auto Defense — автоматические волны и долгосрочная прогрессия.
Оба режима используют те же CreatureDefinition, CreatureInstance и Squad.

## Arena — semi-auto pilot 0.6.0
Это выбранный первый прототип управления: не требовать постоянного ручного перемещения, но дать игроку осмысленные решения во время боя.
- Basic attacks выполняются автоматически по таймерам бойцов.
- Игрок активирует Focus (командный бонус урона) и Guard (снижение входящего урона) с cooldown.
- Rank 1 открывает active ability, rank 2 — ultimate. Support восстанавливает HP отряда; Guardian создаёт барьер; offensive roles наносят урон; Controller/Bruiser могут задерживать ответный удар.
- Guardian принимает фронтальный урон; Support периодически лечит наиболее повреждённого союзника.
- В тренировочном бою один Разоритель, 360 HP, ответный удар каждые 2.25 секунды.
- Победа выдаёт 75 Credits + 8 Mastery один раз за encounter session.
- Combat style влияет на силу атаки/защиту/темп врага.
- Состояние encounter сохраняется в localStorage и восстанавливается после reload при совпадении squad instance IDs; офлайн-бой не симулируется.

- Stage показывает три экземпляра на стороне игрока, противника, статусы атаки/попадания и HP. Это CSS-представление без 3D/физики.\n\n## Что ещё не доказано
Один враг без выбора целей, движения и нескольких линий фронта; нет боевых сцен с настоящими анимациями существ, нет PvP/co-op, boss Arena и enemy roster. Не считать этот пилот финальной моделью управления до проверки Android/desktop и оценки ощущения боя. Direct control можно сравнить позже, если semi-auto не даёт достаточного участия.

## Expedition
Детерминированный aggregate simulator: auto-waves, Credits/Mastery, элиты/боссы, boss gates, offline progress и автоматизация. Это foundation для auto-defense, не полноценная боёвая сцена.

## Shared model
CreatureDefinition содержит species ID, rarity, role, baseStats, abilities, transformation and visual refs.
CreatureInstance содержит instanceId, speciesId, level, XP, rank, fragments, duplicatesAbsorbed, unlocked abilities и acquisition history.
Squad хранит три instanceId. Боевой режим разрешает экземпляр в общий CreatureDefinition и применяет только свои encounter modifiers. Не заводить отдельные несовместимые значения power.

## Rewards
Arena — победы, первые прохождения, испытания и ограниченные mastery milestones. Expedition — повторяемый ресурсный поток, wave milestones и боссы. Не допускать, чтобы один режим был обязательной гриндилкой, а второй — бесполезным.

## MVP validation
Бустер → reveal → коллекция → команда из трёх → Arena → награда/развитие → Expedition → offline summary. Показать, что тот же экземпляр важен в обоих режимах.
PvP, кооператив, trading, matchmaking, MMO, сложная физика и runtime 3D не входят.
