import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: the agent could write the helper itself, but becoming its
// maintainer means trusting the same agent that bloated node_modules.
const line =
  "I can write those 3 lines myself, but then I'd be their maintainer, and as an AI I don't trust that guy — he installed 1,400 packages to check if a number was odd.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
