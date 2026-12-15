// Tamsin's wares. Prices and stat curves follow the Python game's shop.
// Each tier unlocks once the player has cleared `unlockAfter` areas.

import { makeArmor, makeWeapon } from "./classes.js";

export const VIAL_COST = 200;
export const MAX_VIALS = 12;

export const SHOP_TIERS = [
  {
    unlockAfter: 1,
    weapons: [
      ["Pilgrim's Broadsword", 18, 9, 78, 12, 1.5, "Steadfast Cut", 30, 800],
      ["Woodsman's Hatchet", 19, 11, 80, 14, 1.6, "Notch", 32, 900],
      ["Needle Rapier", 16, 15, 88, 20, 1.7, "Pinning Thrust", 28, 1000],
      ["Reed Shortbow", 14, 12, 85, 18, 1.8, "Arrow Fan", 24, 1100],
      ["Bellfounder's Mace", 20, 8, 76, 10, 1.6, "Ringing Blow", 34, 1200],
      ["Gutter Kris", 17, 16, 86, 24, 1.8, "Twist the Knife", 30, 1400],
      ["Tidebreaker Club", 24, 6, 72, 8, 1.5, "Breakwater", 40, 1800],
    ],
    armor: [
      ["Lantern Bearer's Robe", 6, 6, 7, 1.3, 600],
      ["Saltcured Leathers", 9, 6, 9, 1.3, 900],
      ["Gallowsman's Coat", 13, 3, 6, 1.2, 1300],
      ["Pilgrim Mail", 11, 1, 5, 1.3, 1100],
    ],
  },
  {
    unlockAfter: 2,
    weapons: [
      ["Grey Warden's Claymore", 24, 8, 76, 14, 1.6, "Veilsplitter", 40, 3000],
      ["Duskfang Saber", 22, 14, 84, 20, 1.8, "Last Light Draw", 38, 3500],
      ["Kiln Hammer", 28, 5, 70, 10, 1.7, "Slag Wave", 48, 4000],
      ["Thorncrown Glaive", 23, 17, 88, 28, 2.0, "Briar Waltz", 40, 4800],
      ["Orrery Rod", 20, 8, 90, 28, 2.2, "Comet Shard", 34, 5000],
      ["Heavy Bell Maul", 30, 4, 68, 12, 1.8, "Toll", 52, 5500],
    ],
    armor: [
      ["Observatory Vestments", 12, 7, 14, 1.6, 1800],
      ["Ashwalker Set", 15, 4, 9, 1.4, 2000],
      ["Kiln-Plate", 16, 3, 12, 1.5, 2000],
      ["Night Courier Set", 13, 8, 16, 1.6, 2500],
      ["Barrow Knight Armor", 18, 2, 8, 1.5, 3000],
    ],
  },
  {
    unlockAfter: 4,
    weapons: [
      ["Saltwind Zweihander", 32, 6, 74, 16, 1.8, "Riptide Cleave", 56, 7000],
      ["Cathedral Longbow", 24, 8, 80, 26, 2.1, "Vesper Volley", 42, 7500],
      ["Antler Greataxe", 34, 7, 76, 18, 1.9, "Rut", 58, 8000],
      ["Starfall Greatsword", 30, 12, 86, 24, 2.0, "Stilled Star", 52, 8500],
      ["Choirblade", 29, 15, 86, 32, 2.1, "Drowned Aria", 50, 9200],
      ["Anvil Fist", 38, 2, 64, 14, 2.0, "Forgeburst", 68, 11000],
    ],
    armor: [
      ["Thornguard Plate", 22, 0, 8, 1.6, 4000],
      ["Drowned Saint's Habit", 18, 6, 16, 1.8, 4500],
      ["Matron's Antler Mantle", 20, 5, 14, 1.7, 5000],
      ["Chorister Robes", 17, 7, 18, 1.8, 5500],
      ["Anchor-Chain Hauberk", 28, -2, 6, 1.7, 7000],
    ],
  },
  {
    unlockAfter: 6,
    weapons: [
      ["Sunshard Blade", 35, 10, 84, 28, 2.2, "Dawnbreak", 60, 14000],
      ["Eclipse Sickle", 31, 16, 90, 36, 2.4, "Umbra Reap", 54, 15500],
      ["Bellwright's Hammer", 42, 1, 60, 15, 2.1, "Peal of Ending", 76, 16000],
      ["Last Ember Greatsword", 36, 9, 80, 24, 2.1, "Pyre of the Wick", 64, 16500],
    ],
    armor: [
      ["Frostforged Plate", 32, -1, 8, 1.7, 10000],
      ["Rimeveil Shroud", 22, 6, 22, 2.0, 11000],
      ["Bellwright Regalia", 34, -2, 6, 1.7, 12000],
      ["Wick-Lord Raiment", 36, -3, 5, 1.8, 14000],
    ],
  },
].map((tier) => ({
  ...tier,
  weapons: tier.weapons.map(makeWeapon),
  armor: tier.armor.map(makeArmor),
}));
