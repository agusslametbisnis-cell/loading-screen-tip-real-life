import { mkdirSync, writeFileSync } from "node:fs";

const MAX_ENTRY_LENGTH = 160;

const ENTRY =
  "Tip: Replace the smoke alarm battery in daylight, before it starts chirping at 3am like it pays rent.";

function validateEntry(entry: string): string {
  const trimmed = entry.trim();
  if (trimmed.length === 0) {
    throw new Error("Entry must not be empty or whitespace only.");
  }
  if (entry.length > MAX_ENTRY_LENGTH) {
    throw new Error(
      `Entry is ${entry.length} characters; the limit is ${MAX_ENTRY_LENGTH}.`,
    );
  }
  return entry;
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", validateEntry(ENTRY), "utf8");
