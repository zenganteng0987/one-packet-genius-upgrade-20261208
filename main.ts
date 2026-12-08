// One Packet, One Genius Upgrade — V2
// The upgrade: bloom the seasoning packet itself in brown butter,
// turning powdered flavour into a glossy, nutty sauce.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARACTERS = 180;

const sentence =
  "Sizzle the seasoning packet in foaming brown butter until it smells of hazelnuts, then toss the noodles through it with a splash of noodle water for a glossy sauce that clings.";

function assertValid(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry sentence must not be empty.");
  }
  if (text.length > MAX_CHARACTERS) {
    throw new Error(
      `Entry sentence is ${text.length} characters; the limit is ${MAX_CHARACTERS}.`,
    );
  }
  const sentenceEndings = text.match(/[.!?]/g) ?? [];
  if (sentenceEndings.length !== 1 || !text.endsWith(".")) {
    throw new Error("Entry must be exactly one sentence.");
  }
}

function main(): void {
  assertValid(sentence);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, `${sentence}\n`, "utf8");
}

main();
