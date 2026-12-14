import { mkdirSync, writeFileSync } from "node:fs";

const mirrorNote =
  "Morning, Sam — keys in the fruit bowl, coffee in the blue mug, and yes, I heard the shower concert. Encore at dinner; tickets on me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${mirrorNote}\n`, { encoding: "utf8" });
