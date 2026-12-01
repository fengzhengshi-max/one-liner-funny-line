// make.fun one-liner entry: funny line (screen time).
// Deterministic, dependency-free, offline: writes the entry text to /output/entry.txt.
// Entry length: 110 characters (limit 200). No trailing newline is added.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My phone's screen time report just called me a regular, which is the saddest loyalty program I've ever joined.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
