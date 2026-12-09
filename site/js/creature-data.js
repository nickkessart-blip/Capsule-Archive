const rows=[
["aetherfox","Эфирлис","Дикая природа","Uncommon","Скаут","scout","fox","#6ed9ff","#b7f4ff","Быстрый хранитель воздушных троп.",[14,1.25,90,0,0,0],"Попутный ветер","Шаг шквала","Глаз бури","Рывок сквозь строй противника.","Компактная крылатая капсула","Воздушные гребни раскрываются","Зверь с потоковыми крыльями",{x:0,y:0}],
["mossling","Мшистик","Дикая природа","Common","Поддержка","support","sprout","#7ed78d","#d6ee8c","Тихий спутник, питающийся светом.",[8,0.85,115,2.8,0,0],"Живой свет","Пульс спор","Зелёное убежище","Волна спор восстанавливает союзников.","Семенная капсула","Листовые пластины раскрываются","Растительный хранитель с живым светом",{x:50,y:0}],
["emberhorn","Эмберхорн","Дикая природа","Rare","Штурмовик","bruiser","horn","#ff9852","#ffe18a","Кристальный хранитель огненных лесов.",[17,0.9,150,0,0,0],"Угольное сердце","Раскалённый таран","Линия разлома","Мощный прямой удар сбивает врага с темпа.","Капсула с кристаллическими рогами","Броневые сегменты размыкаются","Зверь с жаркими кристаллами",{x:100,y:0}],
["noctyra","Ноктира","Древние силы","Epic","Контроль","controller","bat","#a77dff","#e3c2ff","Древнее создание сумеречных печатей.",[12,1.05,120,0,0,0.12],"Сумрачная печать","Ночная вязь","Полное затмение","На короткое время связывает выбранную цель.","Тёмная капсула с полумесяцами","Раскрываются сумрачные мембраны","Сумеречный летун со светящимися печатями",{x:0,y:100}],
["solwyrm","Солвирм","Древние силы","Legendary","Атакующий","striker","wyrm","#f8cc70","#fff1b7","Змеевидная реликтовая сила древнего солнца.",[24,1.1,135,0,0,0],"Солнечное ядро","Вспышка зари","Рассветный луч","Сфокусированный солнечный разряд по цели.","Реликтовая капсула с золотыми рёбрами","Сегменты вытягиваются в длинный силуэт","Древнее существо с солнечным ядром",{x:50,y:100}],
["basaltide","Базальтид","Дикая природа","Common","Защитник","guardian","stone","#7ea8bc","#d1e1ea","Крепкий каменный зверь из горных разломов.",[9,0.72,190,0,0.18,0],"Каменная плита","Стена разлома","Опора глубин","Поднимает временный барьер перед союзниками.","Каменная капсула с бронеплитами","Бронеплиты расходятся","Массивный каменный зверь с широким панцирем",{x:100,y:100}]
];
const definitions=rows.map((r)=>{
 const [id,name,series,rarity,role,roleId,kind,c1,c2,desc,stats,passive,active,ultimate,activeDescription,sealedForm,revealStep,activeForm,atlas]=r;
 return {id,name,series,rarity,role,roleId,kind,c1,c2,desc,
  baseStats:{attack:stats[0],speed:stats[1],hp:stats[2],heal:stats[3],mitigation:stats[4],control:stats[5]},
  abilities:[
   {id:id+"-passive",name:passive,kind:"passive",unlockRank:0,description:desc},
   {id:id+"-active",name:active,kind:"active",unlockRank:1,cooldownSeconds:14,description:activeDescription},
   {id:id+"-ultimate",name:ultimate,kind:"ultimate",unlockRank:2,cooldownSeconds:34,description:"Сильная способность для кульминации боя."}
  ],
  transformation:{sealedForm,revealSteps:[revealStep,"Оболочка раскрывается по сегментам","Проявляется активный силуэт"],activeForm},
  visual:{kind,c1,c2,atlas}
 };
});
export const CREATURE_DEFINITIONS=Object.freeze(definitions.map((d)=>Object.freeze({
 ...d,baseStats:Object.freeze({...d.baseStats}),abilities:Object.freeze(d.abilities.map((a)=>Object.freeze({...a}))),
 transformation:Object.freeze({...d.transformation,revealSteps:Object.freeze([...d.transformation.revealSteps])}),
 visual:Object.freeze({...d.visual,atlas:Object.freeze({...d.visual.atlas})})
})));
const byId=new Map(CREATURE_DEFINITIONS.map((d)=>[d.id,d]));
export function getCreatureDefinition(id){return byId.get(id)||null}
export function getCreatureCombatProfile(id){const d=getCreatureDefinition(id);return d?{...d.baseStats,role:d.roleId}:null}
