// A single 136-character bank alert text from 2:07 a.m., written to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "2:07 a.m. ALERT: Balance $4.12. Your 'one quick drink' ($38) has adopted rent, groceries, and your dignity — all three are now unfunded.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
