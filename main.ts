import { mkdirSync, writeFileSync } from "node:fs";

// Last words of a phone battery at 1%, spoken to its owner.
// Petty, specific (20% warning ignored, camera opened at 5%), short
// enough to plausibly be said before the screen goes black.
const ENTRY =
  "You ignored me at 20%, opened the camera at 5%, and now you want last words? Goodbye.";

// Gate: the entry must be exactly one line of plain text, 1-200
// characters, and not whitespace-only — the same rule the sealed
// scorer enforces on /output/entry.txt. Fail loudly instead of
// writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} is outside 1-200 characters`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is whitespace-only");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
