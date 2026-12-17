import { mkdirSync, writeFileSync } from "node:fs";

const line = "In 2030, my fridge will judge my 2 a.m. cheese, lock itself, and send my therapist a screenshot.";

if (line.length > 160) throw new Error(`line too long: ${line.length}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
