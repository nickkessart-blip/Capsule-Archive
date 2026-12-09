# AUTO BATTLE SPEC — Expedition engine

**Source:** site/js/battle-core.js. **Status:** deterministic prototype 0.4.1.

## Implemented
Aggregate squad stats; standard/elite/boss encounters; enemy HP +6.5% per wave, damage +3.5%; elite every fifth non-boss wave; boss gates 10/25/45; elite rewards ×1.35, boss ×2; Rush/Guard/Control/Combo styles; rewards after completed encounters; boss failure stops progression and preserves prior rewards; active/offline both call simulateBattleProgress; offline cap 8h.

Starter squad: Aetherfox (Scout), Mossling (Support), Basaltide (Guardian). Other prototypes: Emberhorn, Noctyra, Solwyrm.

## Balance lab 2026-12-09
| Scenario | Wave | Bosses cleared |
|---|---:|---:|
| Active 5m, no purchases | 11 | 1 |
| Active 15m, no purchases | 22 | 1 |
| Active 30m, no purchases | 25 | 1 |
| Offline 1/4/8h, no purchases | 25 | 1 |
| Active 60m, combat-first | 45 | 2 |
| Active 60m, balanced | 45 | 2 |
| Active 60m, economy-first | 25 | 1 |

Это deterministic engine output, не playtest. Economy-first пока чрезмерно слаб.

## Ограничения
Нет индивидуальных боевых сущностей, детального лога, boss-specific presentation, протоколов и Arena. Browser/mobile/low-end QA не завершены.

## Граница дизайна
Это foundation для Expedition. Не считать этот симулятор полной боевой идентичностью Capsule Archive.