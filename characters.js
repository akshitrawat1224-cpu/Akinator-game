/**
 * MindReader Beta v0.1 - Enhanced Fruit Database
 * Updated with 20 improved questions for better identification accuracy.
 */

window.QUESTIONS = [
  // Basic Identification
  { id: "sweet", text: "Is the fruit sweet?" },
  { id: "sour", text: "Is the fruit sour?" },
  { id: "raw", text: "Is the fruit commonly eaten raw?" },
  { id: "seasonal", text: "Is the fruit seasonal?" },
  
  // Appearance
  { id: "red", text: "Is the fruit red in color?" },
  { id: "yellow_orange", text: "Is the fruit yellow or orange?" },
  { id: "green", text: "Is the fruit green on the outside?" },
  { id: "small", text: "Is the fruit small enough to fit in your hand?" },
  { id: "round", text: "Is the fruit round in shape?" },
  { id: "thick_peel", text: "Does the fruit have a thick peel?" },
  
  // Type & Structure
  { id: "seeds_inside", text: "Does the fruit have seeds inside?" },
  { id: "single_pit", text: "Does it have a single large seed (like a pit)?" },
  { id: "citrus", text: "Is it a citrus fruit?" },
  { id: "tree", text: "Does it grow on trees?" },
  { id: "vine_ground", text: "Does it grow on vines or plants close to the ground?" },
  
  // Taste & Texture
  { id: "juicy", text: "Is the fruit juicy?" },
  { id: "crunchy", text: "Is the fruit crunchy when eaten?" },
  { id: "soft_pulp", text: "Does it have a soft pulp inside?" },
  
  // Special Traits
  { id: "juice", text: "Is this fruit commonly used to make juice?" },
  { id: "tropical", text: "Is this fruit tropical?" }
];

window.INITIAL_CHARACTERS = [
  {
    id: 1,
    name: "Apple",
    description: "A common crunchy fruit",
    emoji: "🍎",
    attributes: {
      sweet: 2, sour: -1, raw: 2, seasonal: 2,
      red: 1, yellow_orange: 0, green: 1, small: 2, round: 2, thick_peel: -2,
      seeds_inside: -1, single_pit: -2, citrus: -2, tree: 2, vine_ground: -2,
      juicy: 1, crunchy: 2, soft_pulp: -1,
      juice: 1, tropical: -2
    }
  },
  {
    id: 2,
    name: "Banana",
    description: "A long yellow fruit with a peel",
    emoji: "🍌",
    attributes: {
      sweet: 2, sour: -2, raw: 2, seasonal: 1,
      red: -2, yellow_orange: 2, green: 1, small: 1, round: -1, thick_peel: 1,
      seeds_inside: -2, single_pit: -2, citrus: -2, tree: 1, vine_ground: -2,
      juicy: 1, crunchy: -1, soft_pulp: 2,
      juice: 1, tropical: 2
    }
  },
  {
    id: 3,
    name: "Orange",
    description: "A round juicy citrus fruit",
    emoji: "🍊",
    attributes: {
      sweet: 1, sour: 1, raw: 1, seasonal: 1,
      red: -2, yellow_orange: 2, green: -1, small: 2, round: 2, thick_peel: 2,
      seeds_inside: 0, single_pit: -2, citrus: 2, tree: 2, vine_ground: -2,
      juicy: 2, crunchy: -1, soft_pulp: 1,
      juice: 2, tropical: 1
    }
  },
  {
    id: 4,
    name: "Mango",
    description: "A sweet tropical fruit with one large seed",
    emoji: "🥭",
    attributes: {
      sweet: 2, sour: -1, raw: 2, seasonal: 0,
      red: 1, yellow_orange: 2, green: 1, small: -1, round: 0, thick_peel: 1,
      seeds_inside: -2, single_pit: 2, citrus: -2, tree: 2, vine_ground: -2,
      juicy: 2, crunchy: -1, soft_pulp: 2,
      juice: 2, tropical: 2
    }
  },
  {
    id: 5,
    name: "Grapes",
    description: "Small fruits that grow in bunches",
    emoji: "🍇",
    attributes: {
      sweet: 2, sour: 0, raw: 2, seasonal: 2,
      red: 1, yellow_orange: 0, green: 1, small: 2, round: 2, thick_peel: -2,
      seeds_inside: 0, single_pit: -2, citrus: -2, vine_ground: 2, tree: -1,
      juicy: 2, crunchy: 0, soft_pulp: 1,
      juice: 2, tropical: -2
    }
  },
  {
    id: 6,
    name: "Watermelon",
    description: "A large fruit with lots of water and seeds",
    emoji: "🍉",
    attributes: {
      sweet: 2, sour: -2, raw: 2, seasonal: 2,
      red: 0, yellow_orange: -2, green: 2, small: -2, round: 2, thick_peel: 2,
      seeds_inside: 2, single_pit: -2, citrus: -2, vine_ground: 2, tree: -2,
      juicy: 2, crunchy: -1, soft_pulp: 2,
      juice: 1, tropical: 1
    }
  },
  {
    id: 7,
    name: "Pineapple",
    description: "A tropical fruit with a rough outer skin",
    emoji: "🍍",
    attributes: {
      sweet: 1, sour: 1, raw: 1, seasonal: 1,
      red: -2, yellow_orange: 1, green: 1, small: -2, round: -1, thick_peel: 2,
      seeds_inside: -2, single_pit: -2, citrus: -2, vine_ground: -1, tree: -1,
      juicy: 1, crunchy: 0, soft_pulp: 1,
      juice: 2, tropical: 2
    }
  },
  {
    id: 8,
    name: "Strawberry",
    description: "A small red fruit with tiny seeds on the outside",
    emoji: "🍓",
    attributes: {
      sweet: 2, sour: 0, raw: 2, seasonal: 2,
      red: 2, yellow_orange: -2, green: -2, small: 2, round: 0, thick_peel: -2,
      seeds_inside: -2, single_pit: -2, citrus: -2, vine_ground: 2, tree: -1,
      juicy: 2, crunchy: 0, soft_pulp: 1,
      juice: 1, tropical: -2
    }
  },
  {
    id: 9,
    name: "Papaya",
    description: "A tropical fruit with many black seeds inside",
    emoji: "🧡",
    attributes: {
      sweet: 1, sour: 0, raw: 2, seasonal: 0,
      red: 0, yellow_orange: 2, green: 1, small: 0, round: 1, thick_peel: 1,
      seeds_inside: 2, single_pit: -2, citrus: -2, tree: 1, vine_ground: -2,
      juicy: 2, crunchy: -1, soft_pulp: 2,
      juice: 1, tropical: 2
    }
  },
  {
    id: 10,
    name: "Guava",
    description: "A tropical fruit with many small seeds",
    emoji: "🍈",
    attributes: {
      sweet: 2, sour: 1, raw: 2, seasonal: 1,
      red: 1, yellow_orange: 1, green: 1, small: 1, round: 1, thick_peel: 0,
      seeds_inside: 2, single_pit: -2, citrus: -2, tree: 2, vine_ground: -2,
      juicy: 2, crunchy: 0, soft_pulp: 1,
      juice: 1, tropical: 2
    }
  }
];
