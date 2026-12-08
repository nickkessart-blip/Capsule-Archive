export const species = [
  { id: "aetherfox", name: "Эфирлис", series: "Дикая природа", rarity: "Uncommon", role: "Скаут", kind: "fox", c1: "#6ed9ff", c2: "#b7f4ff", desc: "Быстрый хранитель воздушных троп." },
  { id: "mossling", name: "Мшистик", series: "Дикая природа", rarity: "Common", role: "Поддержка", kind: "sprout", c1: "#7ed78d", c2: "#d6ee8c", desc: "Тихий спутник, питающийся светом." },
  { id: "emberhorn", name: "Эмберхорн", series: "Дикая природа", rarity: "Rare", role: "Страж", kind: "horn", c1: "#ff9852", c2: "#ffe18a", desc: "Кристальный хранитель огненных лесов." },
  { id: "noctyra", name: "Ноктира", series: "Древние силы", rarity: "Epic", role: "Контроль", kind: "bat", c1: "#a77dff", c2: "#e3c2ff", desc: "Древнее создание сумеречных печатей." },
  { id: "solwyrm", name: "Солвирм", series: "Древние силы", rarity: "Legendary", role: "Атакующий", kind: "wyrm", c1: "#f8cc70", c2: "#fff1b7", desc: "Змеевидная реликтовая сила древнего солнца." },
  { id: "basaltide", name: "Базальтид", series: "Дикая природа", rarity: "Common", role: "Защита", kind: "stone", c1: "#7ea8bc", c2: "#d1e1ea", desc: "Крепкий каменный зверь из горных разломов." }
];

export const packs = {
  field: { cost: 250, odds: [42, 28, 20, 8, 2] },
  relic: { cost: 600, odds: [15, 20, 32, 23, 10] }
};

export const rarities = ["Common", "Uncommon", "Rare", "Epic", "Legendary"];

export const initialSave = {
  version: 1,
  coins: 1400,
  gems: 120,
  level: 1,
  xp: 0,
  owned: { aetherfox: 1, mossling: 1, basaltide: 1 },
  fragments: {},
  team: ["aetherfox", "mossling", "basaltide"],
  style: "Rush",
  lastSeen: Date.now(),
  pending: null
};
