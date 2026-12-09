# AGENTS.md — постоянные правила Capsule Archive
## Читать перед каждой задачей
README.md, MASTER_PROMPT_RU.md, docs/GAMEPLAY_VISION.md, docs/GAME_BIBLE.md, docs/BATTLE_MODES_SPEC.md, docs/COLLECTION_AND_PACKS.md, docs/CORE_LOOP.md, docs/INCREMENTAL_SYSTEMS.md, docs/AUTO_BATTLE_SPEC.md, docs/TECHNICAL_ARCHITECTURE.md, docs/MVP_SCOPE.md, docs/ROADMAP.md, docs/DECISIONS.md, docs/OPEN_QUESTIONS.md, docs/AI_HANDOFF.md. Затем проверять код и тесты.

## Product canon
- Capsule Archive = Bakugan Dimensions + Booster Pack Heroes.
- Bakugan Dimensions определяет коллекцию, трансформацию существ, команду, развитие бойцов и прямые сражения.
- Booster Pack Heroes определяет бустеры, экономику, incremental progression, auto waves, Mastery, боссы, главы и автоматизацию.
- Существа и битвы — эмоциональный центр; idle — мета-прогрессия и удобство.
- Предпочтительная архитектура: Arena/Direct Battles + Expedition/Auto Defense на общей коллекции.
- Модель управления Arena требует прототипа.
- 0.4.1 реализует только агрегированный Expedition prototype, не полноценную Arena.
- Prestige не входит в ближайший MVP.

## Economy/collection
Прототипные ресурсы: Credits, Mastery, Species Fragments. У каждого отдельное назначение. Прозрачные вероятности бустеров, seedable pulls, полезные дубликаты. Никаких paid random packs.

## IP/assets
Все существа, капсулы, мир, UI, лор, звук и графика должны быть оригинальными или очищенными по лицензии. Референсы не являются источниками ассетов. Внешние ассеты записывать в docs/ASSET_CATALOG.md. Не генерировать изображения без явной просьбы в текущем запросе.

## Tech/workflow
Static web, no backend/runtime CDN in MVP. Domain logic отделена от renderer. Общие модели существ для двух режимов. Offline progression детерминированный, bounded, idempotent, rollback-safe. Save schema versioning/migration. Слабый ПК и Android — ограничения. Избегать тяжёлого 3D/шейдеров/частиц без профилирования.
Проверить branch/HEAD/tree/source; определить критерии; добавить тесты; запускать npm run verify; не заявлять непроведённые проверки; обновлять docs/roadmap/handoff/changelog; коммитить связные этапы в main; отчитываться о реально сделанном.