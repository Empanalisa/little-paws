// This file holds the starting data: the fictional demo accounts, their pets, 
// their inventory items, and the lists of species and item types the app needs.

export const SPECIES = [ //all the animal species, each array of objects
  {
    id: 'cat',
    name: 'Cat',
    blurb: 'Independent, but secretly a cuddler. Loves sunny spots and tuna.',
    looks: [
      { id: 'cat-cream', name: 'Mochi Cream' },
      { id: 'cat-smoky', name: 'Smoky Gray' },
      { id: 'cat-midnight', name: 'Midnight' },
    ],
  },
  {
    id: 'dog',
    name: 'Dog',
    blurb: 'Loyal, wiggly and always up for a game of fetch.',
    looks: [
      { id: 'dog-tan', name: 'Biscuit Tan' },
      { id: 'dog-patch', name: 'Patches' },
      { id: 'dog-cocoa', name: 'Cocoa' },
    ],
  },
  {
    id: 'bunny',
    name: 'Bunny',
    blurb: 'Gentle and fluffy. Will happily trade a cuddle for an apple.',
    looks: [
      { id: 'bunny-cloud', name: 'Cloud' },
      { id: 'bunny-clover', name: 'Clover' },
      { id: 'bunny-peach', name: 'Peach' },
    ],
  },
  {
    id: 'bear',
    name: 'Bear',
    blurb: 'A sleepy cub with a big heart and a bigger appetite.',
    looks: [
      { id: 'bear-honey', name: 'Honey' },
      { id: 'bear-berry', name: 'Berry' },
      { id: 'bear-panda', name: 'Panda' },
    ],
  },
];

export const ITEM_TYPES = [
  { id: 'food', name: 'Food' },
  { id: 'toy', name: 'Toy' },
  { id: 'accessory', name: 'Accessory' },
];

// Artwork choices for each item type. assetId points at one of these ids.
export const ASSETS = {
  food: [
    { id: 'tuna', name: 'Tuna Can' },
    { id: 'kibble', name: 'Kibble Bowl' },
    { id: 'cookie', name: 'Honey Cookie' },
    { id: 'apple', name: 'Berry Apple' },
    { id: 'milk', name: 'Milk Carton' },
  ],
  toy: [
    { id: 'ball', name: 'Bouncy Ball' },
    { id: 'yarn', name: 'Yarn Ball' },
    { id: 'mouse', name: 'Toy Mouse' },
    { id: 'duck', name: 'Rubber Duck' },
  ],
  accessory: [
    { id: 'bow', name: 'Pink Bow' },
    { id: 'hat', name: 'Party Hat' },
    { id: 'bell', name: 'Collar Bell' },
    { id: 'scarf', name: 'Cozy Scarf' },
  ],
};

// Names for the "Surprise me" button.
export const NAMES = [
  'Mochi', 'Biscuit', 'Pixel', 'Nori', 'Waffles', 'Pudding', 'Bean',
  'Clover', 'Peanut', 'Toast', 'Maple', 'Tofu', 'Sprout', 'Pickles',
];

//Fixed ids for the demo data 

export const U1 = '64f1a0c0e4b0a1b2c3d4e001'; // mika
export const U2 = '64f1a0c0e4b0a1b2c3d4e002'; // juno
export const P_BISCUIT = '64f1a0c0e4b0a1b2c3d4e101'; // belongs to mika
export const P_PEANUT = '64f1a0c0e4b0a1b2c3d4e104'; // belongs to juno

//starting the data:  2 fictional characters

export function buildSeed() {
  const now = new Date().toISOString();

  const pet = (id, ownerId, name, species, appearanceId, hunger, happiness, energy) => ({
    id, ownerId, name, species, appearanceId,
    hunger, happiness, energy,
    createdAt: now, updatedAt: now,
  });

  const item = (id, petId, name, type, assetId, quantity) => ({
    id, petId, name, type, assetId, quantity,
    createdAt: now, updatedAt: now,
  });

  return {
    users: [
      { id: U1, username: 'mika', password: 'paws123', createdAt: now },
      { id: U2, username: 'juno', password: 'paws123', createdAt: now },
    ],
    pets: [
      pet(P_BISCUIT, U1, 'Biscuit', 'dog', 'dog-tan', 55, 62, 70),
      pet('64f1a0c0e4b0a1b2c3d4e102', U1, 'Mochi', 'cat', 'cat-cream', 20, 90, 95),
      pet('64f1a0c0e4b0a1b2c3d4e103', U1, 'Clover', 'bunny', 'bunny-clover', 78, 35, 30),
      pet(P_PEANUT, U2, 'Peanut', 'bear', 'bear-honey', 30, 70, 60),
      pet('64f1a0c0e4b0a1b2c3d4e105', U2, 'Pixel', 'cat', 'cat-midnight', 45, 50, 85),
    ],
    inventoryItems: [
      item('64f1a0c0e4b0a1b2c3d4e201', P_BISCUIT, 'Tuna Can', 'food', 'tuna', 3),
      item('64f1a0c0e4b0a1b2c3d4e202', P_BISCUIT, 'Kibble Bowl', 'food', 'kibble', 2),
      item('64f1a0c0e4b0a1b2c3d4e203', P_BISCUIT, 'Bouncy Ball', 'toy', 'ball', 1),
      item('64f1a0c0e4b0a1b2c3d4e204', P_BISCUIT, 'Party Hat', 'accessory', 'hat', 1),
      item('64f1a0c0e4b0a1b2c3d4e205', '64f1a0c0e4b0a1b2c3d4e102', 'Milk Carton', 'food', 'milk', 2),
      item('64f1a0c0e4b0a1b2c3d4e206', '64f1a0c0e4b0a1b2c3d4e102', 'Yarn Ball', 'toy', 'yarn', 1),
      item('64f1a0c0e4b0a1b2c3d4e207', '64f1a0c0e4b0a1b2c3d4e102', 'Collar Bell', 'accessory', 'bell', 1),
      item('64f1a0c0e4b0a1b2c3d4e208', '64f1a0c0e4b0a1b2c3d4e103', 'Berry Apple', 'food', 'apple', 1),
      item('64f1a0c0e4b0a1b2c3d4e209', '64f1a0c0e4b0a1b2c3d4e103', 'Rubber Duck', 'toy', 'duck', 1),
      item('64f1a0c0e4b0a1b2c3d4e20a', P_PEANUT, 'Honey Cookie', 'food', 'cookie', 4),
      item('64f1a0c0e4b0a1b2c3d4e20b', P_PEANUT, 'Toy Mouse', 'toy', 'mouse', 1),
      item('64f1a0c0e4b0a1b2c3d4e20c', P_PEANUT, 'Cozy Scarf', 'accessory', 'scarf', 1),
      item('64f1a0c0e4b0a1b2c3d4e20d', '64f1a0c0e4b0a1b2c3d4e105', 'Tuna Can', 'food', 'tuna', 1),
      item('64f1a0c0e4b0a1b2c3d4e20e', '64f1a0c0e4b0a1b2c3d4e105', 'Pink Bow', 'accessory', 'bow', 1),
    ],
  };
}