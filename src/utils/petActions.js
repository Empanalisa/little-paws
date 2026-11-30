// holds the gameplay rules from your spec (feed, play and rest, with stats clamped to 0 to 100). 
// It's separate from the screens on purpose: the UI will call these functions and never 
// contain the math itself.
// the idea: pure functions

// The numbers from the assignment, kept in one place.
export const MIN_STAT = 0;
export const MAX_STAT = 100;

// What each action does to a pet's stats.
export const ACTION_RULES = {
  feed: { hunger: -25, happiness: 5, energy: 0 },
  play: { hunger: 10, happiness: 20, energy: -20 },
  rest: { hunger: 10, happiness: 0, energy: 35 },
};

// Stats a newly adopted pet starts with.
export const DEFAULT_STATS = { hunger: 20, happiness: 80, energy: 100 };

// Keep a number between 0 and 100.
export function clamp(value) { 
    //If a pet has 90 happiness and you play (+20), the raw math gives 110
    //clamp(110) turns that back into 100. If hunger is 10 and you feed (-25),
    //the raw math gives -15, and clamp(-15) gives 0.
  return Math.max(MIN_STAT, Math.min(MAX_STAT, Math.round(value)));
}

// Apply an action to a pet's stats.
// Returns the new stats and how much each one actually changed.
export function applyAction(stats, action) {
  const rule = ACTION_RULES[action];
  if (!rule) throw new Error(`Unknown action: ${action}`); //if action no exist

  const next = { //updates stats of each depending on action
    hunger: clamp(stats.hunger + rule.hunger),
    happiness: clamp(stats.happiness + rule.happiness),
    energy: clamp(stats.energy + rule.energy),
  };

//The rule says feeding should lower hunger by 25, but the real change was only -10 because 
//the stat hit the floor at 0. The UI will use deltas to show an honest "-10" 
//next to the hunger bar instead of a misleading "-25".
  const deltas = { //calculates how much each stat changed. delta is new - older differece
    hunger: next.hunger - stats.hunger,
    happiness: next.happiness - stats.happiness,
    energy: next.energy - stats.energy,
  };

  return { next, deltas };
}

// Describe how a pet is feeling, from its stats.
export function statusOf(pet) {
  if (pet.energy <= 25) return { label: 'Sleepy', mood: 'sleep' };
  if (pet.hunger >= 70) return { label: 'Hungry', mood: 'sad' };
  if (pet.happiness <= 30) return { label: 'Lonely', mood: 'sad' };
  if (pet.happiness >= 75 && pet.hunger <= 50) return { label: 'Joyful', mood: 'happy' };
  return { label: 'Content', mood: 'idle' };
}