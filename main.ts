import { mkdirSync, writeFileSync } from "node:fs";

const tip =
  "Tip: Replace the smoke alarm battery in daylight, before it starts chirping at 3am like it pays rent.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tip, "utf8");
