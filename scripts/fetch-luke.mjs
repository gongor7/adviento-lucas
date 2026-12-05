// Fetches Luke chapters 1-24 (Reina-Valera 1909, public domain) from getbible.net
// and writes normalized JSON files to src/content/luke/.
// Usage: npm run fetch:luke  (or: node scripts/fetch-luke.mjs)

import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const API = "https://api.getbible.net/v2/valera/42";
const OUT_DIR = fileURLToPath(new URL("../src/content/luke/", import.meta.url));
const EXPECTED_VERSES = [80, 52, 38, 44, 39, 49, 50, 56, 62, 42, 54, 59, 35, 35, 32, 31, 37, 43, 48, 47, 38, 71, 56, 53];
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// RVR1909 print uses small caps for sentence starts and divine names ("Y ACONTECIÓ",
// "JESÚS", "SEÑOR"). Normalized to Title case for comfortable screen reading.
function normalizeWord(token) {
  const letters = [...token].filter((ch) => /\p{L}/u.test(ch));
  const isAllCaps =
    letters.length >= 2 && letters.every((ch) => ch === ch.toUpperCase() && ch !== ch.toLowerCase());
  if (!isAllCaps) return token;
  let seenFirst = false;
  return [...token]
    .map((ch) => {
      if (!/\p{L}/u.test(ch)) return ch;
      if (!seenFirst) {
        seenFirst = true;
        return ch.toUpperCase();
      }
      return ch.toLowerCase();
    })
    .join("");
}

function normalizeCase(text) {
  return text
    .split(" ")
    .map(normalizeWord)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const counts = [];

  for (let chapter = 1; chapter <= 24; chapter++) {
    const res = await fetch(`${API}/${chapter}.json`);
    if (!res.ok) {
      console.error(`Capítulo ${chapter}: HTTP ${res.status}`);
      process.exit(1);
    }
    const data = await res.json();
    if (data.chapter !== chapter) {
      console.error(`Capítulo ${chapter}: respuesta inesperada (capítulo ${data.chapter})`);
      process.exit(1);
    }
    const expected = EXPECTED_VERSES[chapter - 1];
    if (data.verses.length !== expected) {
      console.error(`Capítulo ${chapter}: ${data.verses.length} versículos (esperados ${expected})`);
      process.exit(1);
    }
    const verses = data.verses
      .slice()
      .sort((a, b) => a.verse - b.verse)
      .map((v) => ({ v: v.verse, t: normalizeCase(v.text) }));
    const out = { chapter, verses };
    await writeFile(
      path.join(OUT_DIR, `luke-${chapter}.json`),
      JSON.stringify(out, null, 2) + "\n",
      "utf8"
    );
    counts.push(`${chapter}:${verses.length}`);
    await sleep(150); // be polite to the free API
  }

  console.log("Versículos por capítulo:", counts.join("  "));
  console.log("OK: Lucas 1-24 (RVR1909) escritos en src/content/luke/");

  // Print the surprise quote (Luke 2:10-11) for the finale screen.
  const luke2 = JSON.parse(await readFile(path.join(OUT_DIR, "luke-2.json"), "utf8"));
  const q = luke2.verses.filter((v) => v.v === 10 || v.v === 11).map((v) => v.t).join(" ");
  console.log("\nCita para la sorpresa (Lucas 2:10-11):\n" + q);
}

import { readFile } from "node:fs/promises";
main().catch((err) => {
  console.error(err);
  process.exit(1);
});
