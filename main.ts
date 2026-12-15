// Technically True: The Late Excuse Open
// Candidates weighed before choosing (modal field = traffic / alarm / train):
//  1. lift stopped at every floor to collect nobody, very politely
//  2. revolving door kept returning me to the lobby like a parcel
//  3. satnav said "recalculating" through three roundabouts twice
//  4. office clock outvoted by my phone and watch, still won
//  5. stairs for my health; health declined at floor nine
//  6. bus waited for a running passenger who was me, behind it
//  7. early for yesterday's meeting, averaging out today
//  8. crossing changed its mind halfway and I obeyed it
// Winner: 8 — a claim that plainly can happen, a straight-face door
// delivery, and the twist lands on the final word.
import { mkdir, writeFile } from "node:fs/promises";

const excuse =
  "Sorry I'm late — the crossing showed me a green man, changed its " +
  "mind halfway across, and I was raised to respect authority.";

const chars = [...excuse].length;
if (chars < 1 || chars > 180 || /[\r\n]/.test(excuse)) {
  throw new Error(`excuse must be one line of 1-180 chars, got ${chars}`);
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", excuse, "utf8");
console.log(excuse);
