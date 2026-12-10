// Your Mom's Most Repeated Line — make.fun entry
// One line: the sentence my mom has repeated ten thousand times,
// word for word the way she says it at the dinner table.
// Writes the line to /output/entry.txt (the harness artifact path)
// and prints it to stdout.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Makan dulu, HP-nya taruh — nasi goreng mama sudah dingin tiga kali gara-gara kamu main game terus!";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
