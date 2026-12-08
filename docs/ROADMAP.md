# Roadmap

## Phase 0 — Preflight
- [ ] Проверить репозиторий, Node/npm, доступные шаблоны DevKit.
- [ ] Сравнить Phaser 3.80.0 / 3.90.0 / 4.2.1 на одинаковом минимальном тесте.
- [ ] Проверить офлайн-запуск и GitHub Pages.
- [ ] Зафиксировать стек и ADR.

## Slice A — Bootable shell
- [ ] Структура проекта и локальный HTTP сервер.
- [ ] Responsive shell desktop/mobile.
- [ ] Boot screen и состояние готовности.
- [ ] Smoke test, console check, capture desktop/mobile.
- [ ] window.__GAME_READY__ и __GAME_STATS__.

## Slice B — Pack reveal
- [ ] Content schema и 3–5 тестовых оригинальных существ.
- [ ] Seeded RNG, drop table и unit tests.
- [ ] Reveal animation и reward card.
- [ ] Выдача одного экземпляра в инвентарь.

## Slice C — Collection
- [ ] Album grid, неизвестные виды, фильтры.
- [ ] Instance details и variants.
- [ ] Duplicate conversion.
- [ ] Save schema, migration, export/import.
- [ ] Integration/regression tests.

## Slice D — Team + idle expedition
- [ ] Roster из трёх экземпляров.
- [ ] Deterministic battle simulator.
- [ ] Одна короткая экспедиция.
- [ ] Offline reward cap и расчёт при возвращении.

## Phase 2 — Content & polish
- [ ] 12–18 видов и две серии.
- [ ] Баланс выпадения, экономика и долгосрочные цели.
- [ ] Accessibility, звук/вибрация с настройками.
- [ ] Low-end profiling.

## Phase 3 — Platform
- [ ] Android wrapper после стабильного Web.
- [ ] Desktop wrapper после Web.
- [ ] Проверка устройств, сборка и release checklist.

Правило: следующий Slice не начинается, пока предыдущий не проходит критерии приёмки.
