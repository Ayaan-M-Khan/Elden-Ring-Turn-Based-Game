// Every foe in Ashveil. Stat curves follow the Python game's ENEMY_TYPES.
// reward: [min, max] cinders dropped on defeat.

const e = (hp, attack, speed, accuracy, crit, critDamage, special, specialDamage, reward, title = "") => ({
  hp, attack, speed, accuracy, crit, critDamage, special, specialDamage, reward, title,
});

export const ENEMIES = {
  // ----- Prologue ---------------------------------------------------------
  "Hollowed Sexton": e(50, 15, 14, 74, 12, 1.6, "Gravedigger's Flurry", 26, [150, 260], "Keeper of the Bell-Crypt"),

  // ----- 1. Gallows Road --------------------------------------------------
  "Veil-Touched Deserter": e(42, 10, 10, 74, 5, 1.4, "Desperate Slash", 18, [70, 140]),
  "Carrion Hound": e(40, 8, 20, 82, 8, 1.4, "Rabid Lunge", 16, [60, 120]),
  "Brother Mourne": e(160, 17, 14, 80, 10, 1.5, "Noose of Penance", 30, [800, 1400], "The Gallows Priest"),

  // ----- 2. Saltmarsh Bastion ---------------------------------------------
  "Drowned Pikeman": e(48, 14, 9, 76, 8, 1.5, "Brine Thrust", 24, [120, 220]),
  "Brine Crawler": e(44, 13, 15, 80, 12, 1.5, "Shell Crush", 22, [110, 200]),
  "Captain Hask": e(210, 20, 10, 78, 10, 1.7, "Chain of the Deep", 36, [1400, 2200], "The Anchor-Bound"),

  // ----- 3. The Glass Observatory -----------------------------------------
  "Lensbound Acolyte": e(46, 18, 12, 88, 14, 1.6, "Focused Glare", 30, [160, 280]),
  "Orrery Sentinel": e(58, 16, 8, 80, 10, 1.5, "Grinding Orbit", 28, [150, 260]),
  "Archivist Corvane": e(240, 24, 16, 84, 14, 1.8, "Falling Constellation", 42, [2000, 3200], "Keeper of Stilled Stars"),

  // ----- 4. The Ember Barrows ---------------------------------------------
  "Ashborn Thrall": e(60, 22, 11, 78, 12, 1.6, "Cinder Grasp", 36, [220, 360]),
  "Kiln Golem": e(75, 24, 5, 70, 8, 1.7, "Furnace Breath", 40, [240, 380]),
  "Grael": e(290, 29, 12, 76, 12, 1.8, "Molten Heart", 50, [3000, 4600], "The Kiln-Hearted"),

  // ----- 5. The Thornwood -------------------------------------------------
  "Briar Stalker": e(62, 26, 18, 84, 18, 1.7, "Thornlash", 42, [300, 480]),
  "Gloam Witch": e(55, 28, 13, 88, 16, 1.8, "Hex of Rot", 46, [320, 500]),
  "The Antlered Matron": e(330, 33, 15, 82, 14, 1.9, "Wild Hunt", 58, [4500, 6800], "Mother of the Thornwood"),

  // ----- 6. The Drowned Cathedral -----------------------------------------
  "Bell-Ringer Husk": e(70, 30, 10, 80, 12, 1.8, "Toll of Ruin", 50, [400, 640]),
  "Sunken Chorister": e(64, 32, 14, 86, 18, 1.9, "Drowning Hymn", 52, [420, 660]),
  "Saint Vesper": e(380, 38, 17, 84, 16, 2.0, "Requiem Tide", 62, [6500, 9500], "Of the Sunken Choir"),

  // ----- 7. The Rime Spire ------------------------------------------------
  "Rime Sentinel": e(80, 36, 9, 78, 14, 1.9, "Glacial Cleave", 58, [600, 900]),
  "Pale Wyrmling": e(72, 38, 16, 84, 20, 2.0, "Frostbreath", 62, [640, 960]),
  "Oren Halloway": e(440, 42, 16, 84, 16, 2.0, "Hammer of the Bell", 70, [12000, 16000], "The Last Bellwright"),

  // ----- 8. The Cracked Sun-Bell ------------------------------------------
  "The Grey Sovereign": e(500, 45, 14, 84, 18, 2.0, "Veilfall", 76, [15000, 20000], "That Which Waits Behind the Veil"),
};

export function spawnEnemy(name) {
  const stats = ENEMIES[name];
  return { name, ...stats, maxHp: stats.hp };
}
