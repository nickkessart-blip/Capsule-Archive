# AGENTS.md — постоянные правила Capsule Archive

## Читать перед каждой задачей
README.md, MASTER_PROMPT_RU.md, docs/GAMEPLAY_VISION.md, docs/GAME_BIBLE.md, docs/BATTLE_MODES_SPEC.md, docs/COLLECTION_AND_PACKS.md, docs/CORE_LOOP.md, docs/INCREMENTAL_SYSTEMS.md, docs/AUTO_BATTLE_SPEC.md, docs/TECHNICAL_ARCHITECTURE.md, docs/MVP_SCOPE.md, docs/ROADMAP.md, docs/DECISIONS.md, docs/OPEN_QUESTIONS.md, docs/AI_HANDOFF.md, docs/ARENA_PROTOTYPE_SPEC.md. Затем проверять main/HEAD, исходники, тесты и Actions.

## Product canon
- Capsule Archive = Bakugan Dimensions + Booster Pack Heroes.
- Существа, трансформация, коллекция, команда и прямые сражения — эмоциональный центр.
- Boosters, Credits/Mastery, auto-waves, боссы, главы, automation и offline progress поддерживают долгую прогрессию.
- Arena и Expedition — два режима одной игры на общей CreatureDefinition/CreatureInstance и одном Squad.
- Runtime 0.6.1 содержит semi-auto Arena combat pilot и первичную creature-first визуальную постановку; финальная модель управления ещё требует плейтеста.
- Первый экран должен быть Arena-first. Не возвращать idle-дашборд с доходом/исследованиями в качестве главного экрана.
- Не превращать Arena в сложный action-platformer без проверки мобильного управления.
- Prestige не входит в ближайший MVP.

## Shared creature model
- Единственный каталог видов: site/js/creature-data.js.
- Единственная модель экземпляров/коллекции/отряда: site/js/collection-core.js.
- CreatureInstance хранит instanceId, speciesId, level, XP, rank, fragments, duplicatesAbsorbed, acquisition metadata и unlockedAbilityIds.
- Squad хранит только instanceId; режимы разрешают его через общий collection service.
- Базовые статы, роли, способности и трансформация определяются один раз.
- Ранг 1 открывает active, ранг 2 — ultimate; Archive содержит рабочее повышение ранга.
- Expedition и Arena получают профили из единого каталога; не заводить параллельные таблицы боевых статов.
- Миграция schema v1/v2 → v3 обязательна; никогда не сбрасывать существующие сохранения.

## Arena pilot
- Arena domain logic: site/js/arena-core.js. UI: site/app.js + site/index.html + site/styles.css.
- Контроль 0.6.0: semi-auto. Basic attacks происходят автоматически; игрок управляет Focus/Guard и доступными способностями бойцов.
- Guardian принимает фронтальный урон и усиливает защитные решения; Support лечит; offensive roles наносят урон/контроль.
- Навыки остаются закрыты до соответствующего ранга экземпляра.
- Arena session сохраняется отдельно в localStorage и восстанавливается после reload только при совпадении instance IDs и валидной структуре. Бой не симулируется офлайн и ставится на паузу вне экрана Arena.\n- Арена обязана показывать существ отряда непосредственно на поле и давать простую визуальную реакцию на атаки/попадания. Не заменять бой одной полосой HP и карточками.
- При изменении состава новая сессия создаётся заново; повреждённый/несовместимый snapshot отбрасывается. Не выдавать награду за defeat/incomplete fight; victory reward должна оставаться однократной.
- Новые враги/способности/эффекты не добавлять ради количества до playtest первого боя.

- Экспедиция показывает Архивную башню и текущую волну в лёгкой 2D-сцене; маркеры врагов только отображают агрегированный simulator, не выдаваясь за независимый AI.\n\n## Economy/collection
Credits — boosters/base upgrades. Mastery — постоянные исследования. Species Fragments — развитие CreatureInstance. Бустер открывается через startPackOpening: единое списание Credits, seed и конкретный результат сохраняются в pending до reveal. Никаких paid random packs.

## UI/art/IP
- Arena-first hierarchy; Archive/Collection/Capsules/Squad/Expedition — отдельные экраны.
- Не оформлять весь UI как типичную idle-таблицу ресурсов, дохода и улучшений.
- Responsive desktop/mobile; touch controls first; слабый ПК и Android — ограничения.
- Все виды/мир/UI/assets оригинальные или с проверенной лицензией. Не генерировать изображения без явной просьбы в текущем запросе.
- Избегать тяжёлого 3D, дорогих шейдеров, fullscreen blur и постоянных частиц.

## Tech/workflow
Static web, ES modules, no backend/runtime CDN. Domain logic отделена от renderer. Offline simulation детерминирована, bounded и rollback-safe. Save schema versioning/migration. Добавлять тесты, запускать npm run verify, не заявлять непроведённые проверки, обновлять docs/changelog/handoff, коммитить связные этапы в main.
