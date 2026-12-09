# INCREMENTAL SYSTEMS — Capsule Archive

Назначение: мета-прогрессия Booster Pack Heroes, поддерживающая коллекцию и бои, но не заменяющая их.

## Роль режимов
Arena — активные цели, проверка сборок и награды за победы/испытания. Expedition — повторяемый автоматический ресурсный поток и offline progress. Оба режима используют общие CreatureDefinition и CreatureInstance.

## Прототипные ресурсы
| Ресурс | Источник | Назначение |
|---|---|---|
| Credits | Expedition, Arena rewards, milestones | бустеры и базовые улучшения |
| Mastery | боссы, milestones, достижения | постоянные исследования и автоматизация |
| Species Fragments | дубликаты и species milestones | развитие конкретного CreatureInstance |
| Protocol Fragments | дубликаты протоколов | возможное развитие протоколов, требует проверки |

Не добавлять premium currency и paid random packs.

## Specimen rank advancement (runtime 0.5.2)
Archive can spend Species Fragments directly on a specimen: rank 1 costs 10 and unlocks active ability metadata; rank 2 costs 25 and unlocks ultimate metadata. The cost and ability lock state are shown in the specimen detail card. This is a working collection action, but it does not yet execute abilities in battle. Creature XP gain and level-up rewards are not implemented.

## Временные петли
Секунды: бой, способности, reveal. Минуты: бустеры, состав, бои, покупки. Часы/дни: ранги, главы, серии существ, протоколы и автоматизация. Offline: только Expedition, bounded cap и честные decision boundaries.

## Automation
Сразу автоматизировать рутинный сбор Expedition rewards. Позже — batch-open, auto-buy с бюджетом и stop conditions, presets и auto-advance. Не скрывать траты и не автоматизировать важные коллекционные открытия без настроек.

## Offline
Текущий прототип: 8 часов, тот же deterministic simulator, monotonic timestamp. Будущий summary: credited time, waves, Credits, Mastery, discoveries (если безопасно), stop reason. Arena офлайн не симулируется.

## Upgrade branches
Текущие прототипы: Combat Power, Credit Yield, Mastery Research. Позже тестировать creature training, ability/rank upgrades и protocol upgrades. Каждая покупка должна менять решение игрока и иметь измеримый эффект.
