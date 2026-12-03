// adulthood-review-01 — make.fun entry for
// "Adulthood, Reviewed in One Sentence"
// (u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0).
//
// Writes one sentence reviewing adulthood to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). No network,
// no model call, no randomness: the same sentence on every run.
//
// The line: adulthood is finally buying everything you begged for
// as a kid — then discovering the receipt was the only gift you
// actually wanted. The laugh lands on the twist: the kid wanted
// the toy, the adult wants the proof of purchase.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Adulthood is buying everything you begged for as a kid, then realising the receipt was the only gift you actually wanted.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-280 gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
