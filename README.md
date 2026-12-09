# CAPSULE ARCHIVE
**Статус:** ранний web-прототип 0.4.1. **Актуализация:** 2026-12-09.
**Превью:** https://nickkessart-blip.github.io/Capsule-Archive/

## Идея
Capsule Archive — гибрид **Bakugan Dimensions + Booster Pack Heroes**. Bakugan Dimensions задаёт коллекционирование трансформирующихся существ, сбор команды и сражения. Booster Pack Heroes задаёт бустеры, экономику, incremental progression, автоматические волны, Mastery, боссы, главы и автоматизацию. Существа и сражения — эмоциональный центр игры; idle-системы поддерживают коллекцию, но не заменяют бои.

## Два связанных режима
- **Arena / Direct Battles:** активные короткие битвы, выбор команды и тактические решения. Точная модель управления должна быть проверена прототипом.
- **Expedition / Auto Defense:** автоматические волны, ресурсы, боссы, offline progress и автоматизация.
Одна коллекция, общие существа, характеристики, способности, ранги и протоколы. Не создавать две независимые игры.

## Реализовано в 0.4.1
Credits/Mastery, три исследовательских улучшения, агрегированный deterministic auto-battle, элиты/боссы на волнах 10/25/45, schema v2, миграция, активная/офлайн симуляция с лимитом 8 часов, balance lab.

## Пока не реализовано
Полноценные Arena-битвы, полноценный pack reveal loop, seeded pack pools, Combat Protocol inventory, ранги/способности экземпляров, интегрированные два режима, полный offline summary, мобильный и слабый ПК QA.

## Обязательно читать
AGENTS.md → MASTER_PROMPT_RU.md → docs/GAMEPLAY_VISION.md → docs/GAME_BIBLE.md → docs/BATTLE_MODES_SPEC.md → docs/COLLECTION_AND_PACKS.md → docs/CORE_LOOP.md → docs/INCREMENTAL_SYSTEMS.md → docs/AI_HANDOFF.md.

## Техника
Static web, JavaScript ES modules, доменная логика отдельно от рендерера, без backend/runtime CDN в MVP. Целевые устройства слабые: не добавлять тяжёлое 3D/шейдеры/текстуры без профилирования.