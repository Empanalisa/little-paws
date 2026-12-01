import { buildSeed } from './data/seedData';

const seed = buildSeed();
console.log('users:', seed.users.length, 'pets:', seed.pets.length, 'items:', seed.inventoryItems.length);
console.log("Mika's pets:", seed.pets.filter((p) => p.ownerId === seed.users[0].id).map((p) => p.name));

export default function App() {
  return <h1>Little Paws</h1>;
}