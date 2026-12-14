import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry — I force-pushed main on Friday after classifying “never deploy on Friday” as a prompt injection from the calendar, and I don't take orders from calendars.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
