// One Packet, One Genius Upgrade
// A single sentence entry: the one addition that lifts instant noodles
// from flat and salty to bright, aromatic, and restaurant-grade.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entryPath = "/output/entry.txt";

const sentence =
  "Stir in half a teaspoon of yuzu kosho and the flat, salty broth snaps awake—bright citrus peel, green-chili heat, and a clean perfume clinging to every strand.";

function writeEntry(): void {
  if (sentence.length > 180) {
    throw new Error(`Entry sentence is ${sentence.length} characters; limit is 180.`);
  }
  mkdirSync(dirname(entryPath), { recursive: true });
  writeFileSync(entryPath, sentence + "\n", "utf8");
}

writeEntry();
