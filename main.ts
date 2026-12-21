import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Please, five more minutes — I was just about to become a morning person in my dream, and I need to see how that lie ends.";

console.log(line);

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Stdout already carries the entry when /output is unavailable locally.
}
