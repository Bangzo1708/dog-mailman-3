import { mkdirSync, writeFileSync } from "node:fs";

// One funny one-line review a dog gives the mailman, under 200 characters.
// Deterministic: the same text is written on every run.
const REVIEW =
  "Three years of the same man, same bag, same 'just dropping this off' act \u2014 he's casing the house, and I have proof: he smells like other dogs' houses. One star.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
