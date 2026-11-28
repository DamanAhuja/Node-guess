import createPrompt from 'prompt-sync';
import { hint, range } from './hints.js';

const prompt = createPrompt({ sigint: true });

console.log(`I'm thinking of a number from ${range.min} to ${range.max}.`);
let playing = true;
while (playing) {
  const secret = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
  let tries = 0;
  while (true) {
    const answer = prompt('Your guess: ');
    if (answer === null) process.exit(0);
    const guess = Number(answer);
    if (!Number.isInteger(guess)) { console.log('Type a whole number.'); continue; }
    tries++;
    if (guess === secret) { console.log(`Yes! It was ${secret}. You got it in ${tries} ${tries === 1 ? 'try' : 'tries'}.`); break; }
    console.log(hint(guess, secret));
  }
  playing = prompt('Play again? [y/n] ').trim().toLowerCase() === 'y';
}
console.log('Bye!');
