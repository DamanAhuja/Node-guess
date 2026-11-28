# Node Guess

Guess the number from 1 to 50, with hints. Node.js with `prompt-sync`, written as ES modules.

- **On desktop:** `npm install`, then `npm start`.

**Tests in Olive:** a **Node.js terminal program using `prompt-sync`**, which reads input with a blocking
read (not readline), and **ES modules**: `"type": "module"` with `import { hint } from './hints.js'`. "Your
guess" should show a text box, "Play again? [y/n]" Yes / No buttons, and each prompt should appear before the
program waits.
