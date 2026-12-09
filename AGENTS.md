# AGENTS.md — постоянные правила Capsule Archive

## Читать перед каждой задачей
README.md, MASTER_PROMPT_RU.md, docs/GAMEPLAY_VISION.md, docs/GAME_BIBLE.md, docs/BATTLE_MODES_SPEC.md, docs/COLLECTION_AND_PACKS.md, docs/CORE_LOOP.md, docs/INCREMENTAL_SYSTEMS.md, docs/AUTO_BATTLE_SPEC.md, docs/TECHNICAL_ARCHITECTURE.md, docs/MVP_SCOPE.md, docs/ROADMAP.md, docs/DECISIONS.md, docs/OPEN_QUESTIONS.md, docs/AI_HANDOFF.md. Затем проверять main/HEAD, исходники, тесты и Actions.

## Product canon
- Capsule Archive = Bakugan Dimensions + Booster Pack Heroes.
- Bakugan Dimensions определяет коллекцию, трансформацию существ, команду, развитие бойцов и прямые сражения.
- Booster Pack Heroes определяет бустеры, экономику, incremental progression, auto waves, Mastery, боссы, главы и автоматизацию.
- Существа и битвы — эмоциональный центр; idle — мета-прогрессия и удобство.
- Предпочтительная архитектура: Arena/Direct Battles + Expedition/Auto Defense на общей коллекции.
- Модель управления Arena требует прототипа.
- Runtime 0.5.2 содержит общую модель CreatureDefinition/CreatureInstance, сохраняемый seeded pack opening и Expedition prototype, но не полноценную Arena.
- Prestige не входит в ближайший MVP.

## Shared creature model
- Единственный каталог видов: site/js/creature-data.js.
- Единственная модель экземпляров/коллекции/отряда: site/js/collection-core.js.
- CreatureInstance хранит стабильный instanceId, speciesId, level, XP, rank, fragments, absorbed duplicates, acquisition metadata и unlocked ability IDs.
- Squad хранит только instanceId; боевые движки получают speciesId через общий адаптер коллекции.
- На MVP действует один связанный экземпляр на вид; дубликаты кормят его фрагментами. Не возвращать параллельные owned counters и species-ID squad.
- Базовые статы, роли, способности и трансформация определяются один раз. Arena/Expedition добавляют только режимные правила.
- Ранг 1 открывает active, ранг 2 — ultimate; Archive содержит рабочее повышение ранга за Species Fragments. XP gain/level progression и исполнение способностей в бою ещё предстоят.
- Миграция schema v1/v2 → v3 обязательна; никогда не сбрасывать существующие сохранения. Незакреплённые старые фрагменты должны сохраняться до обнаружения вида.

## Economy/collection
Прототипные ресурсы: Credits, Mastery, Species Fragments. У каждого отдельное назначение. Прозрачные вероятности бустеров, seedable pulls, полезные дубликаты. Пул должен открываться через startPackOpening: единое списание Credits, seed и конкретный результат сохраняются в pending до reveal. Нельзя повторно списывать валюту при возобновлении pending. Никаких paid random packs.

## IP/assets
Все существа, капсулы, мир, UI, лор, звук и графика должны быть оригинальными или очищенными по лицензии. Референсы не являются источниками ассетов. Внешние ассеты записывать в docs/ASSET_CATALOG.md. Не генерировать изображения без явной просьбы в текущем запросе.

## Tech/workflow
Static web, no backend/runtime CDN в MVP. Domain logic отделена от renderer. Общие модели существ для двух режимов. Offline progression детерминирована, bounded, idempotent, rollback-safe. Save schema versioning/migration. Слабый ПК и Android — ограничения. Избегать тяжёлого 3D/шейдеров/частиц без профилирования.
Проверить branch/HEAD/tree/source; определить критерии; добавить тесты; запускать npm run verify; не заявлять непроведённые проверки; обновлять docs/roadmap/handoff/changelog; коммитить связные этапы в main; отчитываться о реально сделанном.
