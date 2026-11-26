import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = "One star. Waited forty minutes for a table, got seated next to my own inbox, and the special was just last Tuesday, reheated.";

function fail(message) {
  console.error("error: " + message);
  process.exit(1);
}

const entryPath = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
const shipped = readFileSync(entryPath, "utf8");
if (shipped !== ENTRY) {
  fail("entry.txt shipped in the repository does not match the entry in main.ts");
}

const length = [...ENTRY].length;
if (length < 1 || length > 180) {
  fail("entry must be 1-180 characters, got " + length);
}
if (ENTRY.trim().length === 0) {
  fail("entry must not be whitespace only");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}
if (ENTRY.includes("#") || ENTRY.includes("\t")) {
  fail("entry must be plain text with no hashtags or tabs");
}
for (const ch of ENTRY) {
  if (ch.charCodeAt(0) < 32) {
    fail("entry must not contain control characters");
  }
}
if (/[\u200B\u200C\u200D\uFEFF]/.test(ENTRY)) {
  fail("entry must not contain invisible characters (zero-width or byte order mark)");
}
if (ENTRY !== ENTRY.trim() || ENTRY.includes("  ")) {
  fail("entry must not have leading, trailing, or doubled whitespace");
}
const words = ENTRY.trim().split(/\s+/).length;
if (words > 25) {
  fail("entry must be at most 25 words, got " + words);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
