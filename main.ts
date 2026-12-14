// Entry program for the make.fun contributed campaign of 14 Dec 2026.
// Its whole job is to hand the grader the list of sponsored bounties:
// copy BOUNTY.json, byte for byte, into the output folder it is given.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

function findBountyFile(): string {
  const candidates = [join(here, "BOUNTY.json")];
  const botDir = process.env.MAKEFUN_BOT_DIR;
  if (botDir) candidates.push(join(resolve(botDir), "BOUNTY.json"));
  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }
  throw new Error(`BOUNTY.json not found next to main.ts (looked in: ${candidates.join(", ")})`);
}

function main(): void {
  const source = findBountyFile();

  // Refuse to hand over a list the grader cannot read.
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(source, "utf8"));
  } catch (err) {
    throw new Error(`BOUNTY.json is not valid JSON: ${(err as Error).message}`);
  }
  const bounties = (parsed as { bounties?: unknown }).bounties;
  if (!Array.isArray(bounties) || bounties.length === 0 || bounties.some((b) => typeof b !== "string")) {
    throw new Error('BOUNTY.json must hold a non-empty "bounties" array of strings');
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : "/output";
  mkdirSync(outDir, { recursive: true });
  copyFileSync(source, join(outDir, "BOUNTY.json"));
}

try {
  main();
} catch (err) {
  console.error(`contrib1214 entry failed: ${(err as Error).message}`);
  process.exit(1);
}
