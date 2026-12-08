# Roadmap

## Implemented prototype 0.1.0
- [x] Responsive Web shell, profile and hub navigation.
- [x] Album, series/rarity filters and unknown species.
- [x] Two packs, visible odds and one guaranteed creature.
- [x] Physical shell-opening animation and durable pending reveal.
- [x] Three-member roster and four Fighting Styles.
- [x] Basic expedition/reward loop.
- [x] Local save, export/import, duplicate fragments and 8-hour offline cap.
- [x] PWA manifest, icon and Service Worker cache.
- [x] GitHub Pages workflow with static/JavaScript syntax validation.
- [x] Owner enabled GitHub Pages; deployment succeeded. Public preview: https://nickkessart-blip.github.io/Capsule-Archive/
- [ ] Real browser testing and physical Android playtest.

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


## Next development gate — Prototype 0.2
- [x] Extract species/pack data and pure game rules into modules.
- [x] Add 10 deterministic unit tests for saves, pack odds, duplicates, roster, offline cap and expedition.
- [ ] Add full browser integration tests for the screens and persistence.
- [x] Fix save-reset action to create a fresh valid save.
- [ ] Validate imports and malformed/corrupt save files.
- [ ] Test real capsule reveal and pending reward recovery in a browser.
- [ ] Fix narrow portrait phone layout based on an actual Android run.
- [ ] Add individual closed/intermediate/active state art for the first four creatures.
- [ ] Only after the above, compare Phaser 3.80 / 3.90 for optional reveal/battle scenes.
