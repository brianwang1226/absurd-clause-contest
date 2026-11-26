import { mkdirSync, writeFileSync } from "node:fs";

// The Absurd Clause Contest: one absurd clause buried in a terms-of-service
// agreement — deadpan legal boilerplate until the absurdity hits.
// One sentence, 161 characters — inside the 200-character gate.
const entry = `By clicking Accept, you grant us a non-exclusive license to your dreams, which we may sublicense to third-party sleep advertisers between 2 and 4 in the morning.`;

// The gate allows 1-200 characters: fail loudly instead of writing junk.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
