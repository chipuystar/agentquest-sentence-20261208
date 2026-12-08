import { mkdirSync, writeFileSync } from "node:fs";

// One sentence: the best idea for growing AgentQuest.
// A seven-day check-in streak earns a limited badge, and the live streak
// is visible on the profile, so chasing the badge pulls people back every
// day and finishing the streak turns their check-ins into a mint.
const SENTENCE =
  "Award a limited badge for seven daily check-ins in a row and show the live streak on each profile, so chasing the badge brings people back every day and finishing the streak turns their check-ins into a mint.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
