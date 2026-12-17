// Entry point: writes the alert byte-exact to /output/entry.txt
// (no trailing newline) and echoes it. Deterministic, self-contained,
// no dependencies, no network, no secrets. Node 22.18+ runs .ts directly.

import { mkdirSync, writeFileSync } from "node:fs";
import { ENTRY, validateEntry } from "./entry.ts";

function main(): void {
  validateEntry(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(ENTRY);
}

main();
