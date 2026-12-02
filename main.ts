import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line that sells sunscreen to a vampire.
// Setup: an immortal's pride. Twist: the sunrise is not a death sentence,
// it is a public embarrassment — in front of everyone he ever turned.
const ENTRY =
  "SPF 5000 \u2014 the only thing standing between you and a sunrise, in public, in front of everyone you've ever turned.";

// The competition's gate: a single line of 1-199 characters. Fail loudly
// rather than writing an entry the judge would reject.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${ENTRY.length}`);
}

// The platform runs the program as an unprivileged user and may mount the
// output directory elsewhere, so honour MAKEFUN_OUTPUT_DIR when it is set
// instead of assuming /output is writable (lesson 26: existsSync is not
// enough — a path can exist and still be unreadable/unwritable).
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(`${OUT_DIR}/entry.txt`, ENTRY, "utf8");
}

main();
