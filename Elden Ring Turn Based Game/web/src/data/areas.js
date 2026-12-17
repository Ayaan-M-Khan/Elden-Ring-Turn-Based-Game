// The world of Ashveil: the prologue, 8 areas and 2 endings.
//
// Each area follows the Python game's story loop:
//   intro -> 1-2 minions -> boss intro -> boss -> rest (+ shop) -> next area
// finalStretch: no shop; vials are refilled to the maximum instead.
// ending:       the boss fight is followed by the final choice.
//
// palette colours tint the whole screen while the player is in that area.

export const PROLOGUE = {
  palette: { sky: "#120f14", haze: "#2a2026", accent: "#d9a35b" },
  intro:
    "Long ago the Sun-Bell rang each dawn from the top of the world, and its note kept the day alive. " +
    "Then the Bell cracked. Its last note faded, and a grey Veil fell across the land, smothering the light.\n\n" +
    "Those who still carry a spark of the old fire are called Wicks. You are one of them.\n\n" +
    "You wake on a cold stone slab in the Bell-Crypt of Low Varrow. The candles around you are long dead. " +
    "Somewhere above, wind moans through a broken tower.",
  choicePrompt: "Two ways lead out of the crypt.",
  choices: [
    {
      id: "stair",
      label: "Climb the spiral stair",
      hint: "Toward the broken tower and the open sky.",
      result:
        "You climb toward the wind. At the top, the Veil hangs over the valley like wet wool, " +
        "and far away a single ember of light pulses on the horizon: the Sun-Bell, still waiting.\n\n" +
        "Behind you, iron scrapes stone. A gaunt figure in a gravedigger's smock rises from the dark, " +
        "its shovel sharpened to a blade.",
    },
    {
      id: "ossuary",
      label: "Descend into the ossuary",
      hint: "Through the bone halls, toward the river.",
      result:
        "You walk among shelves of skulls, each one with a coin of grey wax pressed into its brow. " +
        "Words scratched into the wall read: Ring it, or let it rest. Either way, go up.\n\n" +
        "A lantern sways in the dark ahead. The thing carrying it has not been alive for a very long time.",
    },
  ],
  enemy: "Hollowed Sexton",
  aftermath:
    "The Sexton crumbles into ash and wax. Where it fell, a small flame flickers and leaps into your chest. " +
    "Your spark burns a little brighter.\n\n" +
    "You step out of the crypt and onto the Gallows Road. Ashveil lies before you.",
};

export const AREAS = [
  {
    name: "Gallows Road",
    palette: { sky: "#16131a", haze: "#3a2c2a", accent: "#d39a52" },
    intro:
      "The old pilgrim road winds between leafless oaks. Every tree bears a rope, and every rope bears a lantern " +
      "that no one lights anymore. Deserters from the Sun-Guard haunt these trees, half-swallowed by the Veil, " +
      "and the carrion dogs follow wherever they go.",
    enemies: ["Veil-Touched Deserter", "Carrion Hound"],
    bossIntro:
      "At the crossroads stands a gallows larger than the rest. A tall priest in a mourning hood waits beneath it, " +
      "a noose wound around his arm like a whip.\n\n" +
      "\"Another Wick, crawling toward the Bell. Every one of you thinks you are the last light. " +
      "I have hanged a hundred last lights.\"\n\n" +
      "Brother Mourne lets the noose fall.",
    boss: "Brother Mourne",
    restText:
      "Beneath the gallows you find a Lantern Shrine: a small iron lamp, cold but whole. " +
      "When you touch it, the wick catches. Warmth floods back into your limbs.\n\n" +
      "A hunched woman steps out of the trees with a cart full of lamps and blades. " +
      "\"Name's Tamsin. I trade with anyone still burning. Cinders, Wick. Show me your cinders.\"",
  },
  {
    name: "Saltmarsh Bastion",
    palette: { sky: "#0d1418", haze: "#1e3438", accent: "#7fb6b0" },
    intro:
      "The road ends at a sea fortress half-sunk in black marsh water. At high tide the lower halls flood, " +
      "and the soldiers who once guarded them still stand their posts, bloated and patient, " +
      "their pikes crusted with salt.",
    enemies: ["Drowned Pikeman", "Brine Crawler"],
    bossIntro:
      "On the flooded parade ground, a giant in a rusted captain's coat drags an anchor behind him on a chain. " +
      "The chain is bolted to his own spine.\n\n" +
      "\"The tide took my ship and my crew. It will not take my post.\"\n\n" +
      "Captain Hask swings the anchor over his head.",
    boss: "Captain Hask",
    restText:
      "In the captain's quarters, a shrine lamp hangs from a hook, swaying with the tide. " +
      "You light it, and the salt-damp chill leaves your bones.\n\n" +
      "Tamsin's cart rattles in through the sea gate. \"Fine fortress. Terrible plumbing.\"",
  },
  {
    name: "The Glass Observatory",
    palette: { sky: "#0f0f1c", haze: "#25264a", accent: "#9aa8ff" },
    intro:
      "On a cliff above the marsh stands a tower of glass. Before the Veil, the scholars here charted every star. " +
      "Now the stars have stopped moving, and the acolytes stare through their lenses at a sky " +
      "that never changes, waiting for something to happen.",
    enemies: ["Lensbound Acolyte", "Orrery Sentinel"],
    bossIntro:
      "At the top of the tower, an old scholar floats above a great brass orrery. " +
      "Pinned to the dome above him, a thousand stars hang perfectly still.\n\n" +
      "\"I stopped them, Wick. I stopped the stars so that nothing more would be lost. " +
      "Your Bell would start them turning again. I cannot allow it.\"\n\n" +
      "Archivist Corvane lifts a hand, and the stars begin to fall.",
    boss: "Archivist Corvane",
    restText:
      "With Corvane gone, the stars above the dome shiver and begin, very slowly, to turn. " +
      "A shrine lamp sits among the star charts. Its flame burns a faint blue.\n\n" +
      "Tamsin squints at the moving sky. \"Huh. Haven't seen that in thirty years.\"",
  },
  {
    name: "The Ember Barrows",
    palette: { sky: "#1a0d0a", haze: "#4a1e12", accent: "#ff7a3d" },
    intro:
      "Beyond the cliffs, the earth is cracked and glowing. These barrows were the kilns where the Sun-Bell was cast, " +
      "and their fires never went out. The workers who tended them have become part of the coal, " +
      "and they still shovel, and still burn.",
    enemies: ["Ashborn Thrall", "Kiln Golem"],
    bossIntro:
      "In the great forge, a figure of cooling iron stands at an anvil the size of a house. " +
      "Through the cracks in its chest, you can see a heart of molten metal, beating.\n\n" +
      "\"I poured the Bell. I knew the flaw was there. I poured it anyway.\"\n\n" +
      "Grael, the Kiln-Hearted, raises its hammer.",
    boss: "Grael",
    restText:
      "The forge falls quiet for the first time in an age. In the ashes, you find a shrine lamp " +
      "with a flame that burns red and steady.\n\n" +
      "Tamsin fans the smoke away. \"Smells like my grandmother's cooking. Buy something.\"",
  },
  {
    name: "The Thornwood",
    palette: { sky: "#0c140e", haze: "#1f3322", accent: "#a6c46a" },
    intro:
      "A forest has grown over the road, a forest of thorns as thick as your arm. Without sunlight, " +
      "the trees feed on whatever wanders in. Hunters stalk the paths, and in the clearings, " +
      "witches burn grey candles to keep the forest asleep.",
    enemies: ["Briar Stalker", "Gloam Witch"],
    bossIntro:
      "At the heart of the wood, a great stag-headed figure rises from a nest of thorns, " +
      "her antlers hung with the bones of every hunter who came before you.\n\n" +
      "\"The forest grows best in the dark, little spark. Every one of my children would wither in your dawn.\"\n\n" +
      "The Antlered Matron lowers her head to charge.",
    boss: "The Antlered Matron",
    restText:
      "The thorns pull back from the Matron's nest, leaving a ring of soft moss and a shrine lamp " +
      "wound in green vines. Its flame smells of rain.\n\n" +
      "Tamsin picks a thorn out of her cart wheel. \"Last place I go without a machete.\"",
  },
  {
    name: "The Drowned Cathedral",
    palette: { sky: "#0b0f17", haze: "#1c2638", accent: "#c8b98a" },
    intro:
      "The cathedral of the Sun-Bell's priests sank into a lake when the Veil fell. Its bells still ring " +
      "under the water, slow and muffled. The bell-ringers never stopped pulling the ropes, " +
      "and the choir never stopped singing, though their lungs are full of water.",
    enemies: ["Bell-Ringer Husk", "Sunken Chorister"],
    bossIntro:
      "In the flooded nave, a woman in white walks on the surface of the water. Her voice fills the cathedral, " +
      "and the drowned choir sings with her.\n\n" +
      "\"We prayed for the dawn, and the dawn did not come. So we learned to sing in the dark. " +
      "Lay down, Wick. Sing with us.\"\n\n" +
      "Saint Vesper's hymn rises into a roar.",
    boss: "Saint Vesper",
    restText:
      "The choir falls silent. The water drains slowly from the nave, and in the altar's shadow " +
      "a shrine lamp gleams gold.\n\n" +
      "Tamsin's voice echoes from the doors. \"Only one shrine left between you and the Spire, Wick. " +
      "After this, you're on your own. Spend it all.\"",
  },
  {
    name: "The Rime Spire",
    finalStretch: true,
    palette: { sky: "#0d1219", haze: "#2a3a4c", accent: "#cfe3f2" },
    intro:
      "The Spire climbs into the clouds, a frozen stair cut into the side of the mountain. " +
      "At its top hangs the Sun-Bell. The higher you go, the colder it gets, " +
      "and the Veil turns to snow that never melts.",
    enemies: ["Rime Sentinel", "Pale Wyrmling"],
    bossIntro:
      "On the last landing, an old man stands before the gate to the Bell. His hammer is taller than he is, " +
      "and frost has grown thick across his beard.\n\n" +
      "\"I tuned that Bell for fifty years. When it cracked, I swore no one would touch it again " +
      "until it could be rung true. You cannot ring it true. No one can.\"\n\n" +
      "Oren Halloway, the Last Bellwright, raises his hammer.",
    boss: "Oren Halloway",
    restText:
      "Oren kneels in the snow and lets the hammer fall. \"Maybe... maybe you can,\" he whispers, and is still.\n\n" +
      "Beside him burns the last shrine lamp in Ashveil. You warm your hands, and every vial you carry " +
      "fills to the brim with golden light.",
  },
  {
    name: "The Cracked Sun-Bell",
    ending: true,
    palette: { sky: "#0a0a0c", haze: "#2c2a30", accent: "#ffd27a" },
    intro:
      "The Bell is enormous, a cathedral of bronze hanging in the clouds. A crack runs from its lip to its crown, " +
      "and from the crack pours the Veil itself, grey and endless.\n\n" +
      "No more soldiers stand in your way. Only the silence.",
    enemies: [],
    bossIntro:
      "The Veil gathers itself into a shape: tall, faceless and crowned with ash. " +
      "When it speaks, it uses your own voice.\n\n" +
      "\"Why ring it? The dark is quiet. The dark is kind. Nothing ends in the dark, Wick. Nothing dies.\"\n\n" +
      "The Grey Sovereign opens its arms.",
    boss: "The Grey Sovereign",
  },
];

export const ENDING = {
  prompt:
    "The Grey Sovereign comes apart like smoke in the wind. The crack in the Bell glows with your own light. " +
    "The rope hangs before you, frayed but whole.\n\nThe fate of Ashveil is yours to decide.",
  choices: [
    {
      id: "ring",
      label: "Ring the Bell",
      hint: "Pour your flame into the crack and let the dawn return.",
      title: "The First Dawn",
      text: (name, cinders) =>
        `You pull the rope. Your spark rushes out of you and into the bronze, filling the crack with fire. ` +
        `The Bell rings, a note so deep that the mountains answer it.\n\n` +
        `Across Ashveil, the Veil tears open. For the first time in an age, the sun rises.\n\n` +
        `In every village, they will tell the story of ${name}, the Wick who rang the dawn.\n\n` +
        `Cinders carried to the end: ${cinders.toLocaleString()}`,
    },
    {
      id: "silence",
      label: "Let it fall silent",
      hint: "Take the Sovereign's crown and rule the endless grey.",
      title: "The Ashen Quiet",
      text: (name, cinders) =>
        `You let go of the rope. The Veil coils around your shoulders like a cloak, and the ash forms a crown on your brow.\n\n` +
        `The Bell will never ring again. Nothing in Ashveil will grow, and nothing will die. ` +
        `It is very quiet, and you are its sovereign.\n\n` +
        `${name}, the Grey Sovereign, keeps the long silence.\n\n` +
        `Cinders carried to the end: ${cinders.toLocaleString()}`,
    },
  ],
};
