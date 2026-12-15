// The 8 starting classes. Stats mirror the Python game's classes one for one;
// only the names, gear and flavour belong to the world of Ashveil.
//
// weapon: [name, attack, speed, accuracy, critChance, critDamage, special, specialDamage]
// armor:  [name, defense, speed, critChance, critDamage]

export const CLASSES = [
  {
    id: "warden",
    name: "Warden",
    blurb: "High health, strong defense. A reliable fighter who holds the line.",
    hp: 130,
    defense: 6,
    speed: 10,
    weapon: ["Iron Longblade", 16, 10, 80, 15, 1.5, "Hold the Line", 26],
    armor: ["Warden's Brigandine", 12, 3, 5, 1.2],
  },
  {
    id: "duelist",
    name: "Duelist",
    blurb: "High speed, sharp crits. Swift and deadly.",
    hp: 95,
    defense: 0,
    speed: 16,
    weapon: ["Thornsteel Saber", 18, 14, 86, 18, 1.6, "Drawn Cut", 37],
    armor: ["Courtly Doublet", 8, 6, 8, 1.3],
  },
  {
    id: "ironclad",
    name: "Ironclad",
    blurb: "Massive health, heavy blows. Slow but unstoppable.",
    hp: 150,
    defense: 4,
    speed: 7,
    weapon: ["Splitting Axe", 22, 7, 75, 10, 1.6, "Bellow", 36],
    armor: ["Riveted Plate", 10, 1, 4, 1.3],
  },
  {
    id: "skirmisher",
    name: "Skirmisher",
    blurb: "Balanced speed and attack. Dances in and out of reach.",
    hp: 105,
    defense: 0,
    speed: 14,
    weapon: ["Twin Hooks", 17, 13, 84, 16, 1.6, "Whirling Hooks", 28],
    armor: ["Rover's Leathers", 8, 5, 7, 1.3],
  },
  {
    id: "starreader",
    name: "Starreader",
    blurb: "Fragile, but precise and devastating on a crit. A glass cannon.",
    hp: 80,
    defense: 0,
    speed: 12,
    weapon: ["Lens Staff", 14, 12, 94, 22, 2.0, "Shard of Dusk", 28],
    armor: ["Starreader's Robe", 4, 7, 12, 1.5],
  },
  {
    id: "chanter",
    name: "Chanter",
    blurb: "Moderate stats, blessed healing. Vials heal more and recover faster.",
    hp: 110,
    defense: 3,
    speed: 11,
    weapon: ["Hymn Spear", 15, 11, 82, 12, 1.5, "Litany Strike", 26],
    armor: ["Chanter's Vestment", 5, 6, 6, 1.3],
    perk: { healCooldown: 1, healBonus: 5 },
  },
  {
    id: "cutpurse",
    name: "Cutpurse",
    blurb: "High crit chance and speed. Strikes first, strikes hard.",
    hp: 88,
    defense: 0,
    speed: 18,
    weapon: ["Notched Knife", 13, 18, 92, 28, 1.9, "Gutter Lunge", 24],
    armor: ["Nightrunner Wraps", 6, 8, 14, 1.6],
  },
  {
    id: "castaway",
    name: "Castaway",
    blurb: "No armor, no advantages. For the brave, or the foolish.",
    hp: 85,
    defense: 0,
    speed: 10,
    weapon: ["Driftwood Club", 12, 10, 78, 8, 1.4, "Flail About", 20],
    armor: ["Sea-Torn Rags", 0, 0, 0, 1.0],
  },
];

export function makeWeapon([name, attack, speed, accuracy, crit, critDamage, special, specialDamage, cost = 0]) {
  return { name, attack, speed, accuracy, crit, critDamage, special, specialDamage, cost };
}

export function makeArmor([name, defense, speed, crit, critDamage, cost = 0]) {
  return { name, defense, speed, crit, critDamage, cost };
}
