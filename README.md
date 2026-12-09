# CAPSULE ARCHIVE
**Статус:** ранний web-прототип 0.5.2. **Актуализация:** 2026-12-10.
**Превью:** https://nickkessart-blip.github.io/Capsule-Archive/

## Идея
Capsule Archive — гибрид Bakugan Dimensions + Booster Pack Heroes. Bakugan Dimensions задаёт коллекционирование трансформирующихся существ, сбор команды и сражения. Booster Pack Heroes задаёт бустеры, экономику, incremental progression, автоматические волны, Mastery, боссы, главы и автоматизацию. Существа и сражения — эмоциональный центр игры; idle-системы поддерживают коллекцию, но не заменяют бои.

## Два связанных режима
- Arena / Direct Battles: активные короткие битвы, выбор команды и тактические решения. Точная модель управления должна быть проверена прототипом.
- Expedition / Auto Defense: автоматические волны, ресурсы, боссы, offline progress и автоматизация.
Одна коллекция, единый каталог видов и единые экземпляры бойцов. Режимы не имеют отдельных roster/power-моделей.

## Реализовано в 0.5.2
- Канонический каталог шести уже существующих видов: роли, базовые боевые характеристики, три слота способностей, стадии трансформации и координаты атласа.
- Постоянные CreatureInstance: ID, вид, уровень, XP, ранг, фрагменты, история дубликатов, источник и дата получения.
- Команда хранит ID экземпляров, Expedition разрешает их в виды через общий collection service.
- Дубликаты развивают привязанный экземпляр фрагментами; ранги открывают active/ultimate способности.
- В Archive работают повышение ранга за фрагменты и просмотр состояний способностей.
- Save schema v3 с миграцией v1/v2, сохраняющей старую коллекцию и incremental progress.
- Бустер открывается одной доменной операцией: Credits списываются один раз, pull seed и итоговый предмет сохраняются до анимации.
- Сохранены Credits/Mastery, три исследования, deterministic Expedition, боссы, главы и offline cap 8 часов.

## Не реализовано
Полноценная Arena, исполнение активных способностей в бою, полностью отполированная reveal-система и расширенные пулы, функциональная тренировка/ранги в UI, несколько экземпляров одного вида, Combat Protocol inventory, offline summary и мобильный/слабый ПК QA. Текущие анимации открытия и автосимуляция остаются прототипом.

## Обязательно читать
README.md → AGENTS.md → MASTER_PROMPT_RU.md → docs/GAMEPLAY_VISION.md → docs/GAME_BIBLE.md → docs/BATTLE_MODES_SPEC.md → docs/COLLECTION_AND_PACKS.md → docs/CORE_LOOP.md → docs/INCREMENTAL_SYSTEMS.md → docs/AI_HANDOFF.md → docs/ROADMAP.md. Также читать документы, перечисленные в AGENTS.md.

## Техника и запуск
Static web, JavaScript ES modules, доменная логика отдельно от рендерера, без backend/runtime CDN в MVP. Shared creature model находится в site/js/creature-data.js и site/js/collection-core.js; бой и UI не должны дублировать определения.

\`\`\`bash
npm install
npm run verify
python -m http.server 8000 --directory site
\`\`\`
Открыть http://localhost:8000, не file://.
