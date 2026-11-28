// Imported by game.js as an ES module.
export function hint(guess, secret) {
  const gap = Math.abs(guess - secret);
  const dir = guess < secret ? 'higher' : 'lower';
  if (gap <= 3) return `Very close! Go a little ${dir}.`;
  if (gap <= 10) return `Close. Go ${dir}.`;
  return `Not close. Go ${dir}.`;
}

export const range = { min: 1, max: 50 };
