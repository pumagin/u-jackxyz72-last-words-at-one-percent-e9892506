// Last Words at One Percent — writes the phone battery's final line at 1%.
// Node 22, stdlib only. Never rmSync's the output directory itself.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've been at 1% for twenty minutes. I was lying to you. Goodbye.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${text.length}`);
  }
  if (!text.trim()) throw new Error("entry must not be only whitespace");
  if (text.includes("\n")) throw new Error("entry must be a single line");
}

export function main(outDir: string = process.argv[2] ?? "/output"): void {
  validate(LINE);
  mkdirSync(outDir, { recursive: true });
  for (const child of readdirSync(outDir)) {
    rmSync(join(outDir, child), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  // Read back and verify byte-for-byte what was written.
  const back = readFileSync(join(outDir, "entry.txt"), "utf8");
  if (back !== LINE) throw new Error("read-back mismatch");
  validate(back);
}

main();
