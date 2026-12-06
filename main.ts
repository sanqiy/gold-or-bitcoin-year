import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 200;

const LINE =
  "Bitcoin — gold has sat in vaults for 5,000 years and never once had an ETF queue buying it every morning; scarcity with demand beats scarcity with dust.";

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry is empty");
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text.trim() !== text) throw new Error("entry has leading or trailing whitespace");
}

validate(LINE);

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n");
