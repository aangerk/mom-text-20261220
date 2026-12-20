// Mom Just Learned to Text: The One-Liner — one line, at most 120
// characters: the funniest text a mom sends right after first learning
// to text. Writes the entry to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "HI HONEY ITS MOM. I FOUND THE LETTERS. DONT REPLY, ITS 10 CENTS A LETTER. HONK TWICE SO I KNOW THIS WORKED. LOVE MOM";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: one line, 1-120 characters; the trailing newline written
  // below counts too, so keep the line itself at 119 or fewer.
  if (chars < 1 || chars + 1 > 120) throw new Error(`gate: ${chars} chars, need 1-119`);
  if (text.includes("\n")) throw new Error("gate: must be one line");
  if (!text.trim()) throw new Error("gate: whitespace only");
  // The joke's load-bearing beats: caps-lock fumbling, the per-letter
  // cost fear (which her own long message is busy racking up), the
  // honk-twice delivery confirmation, and the signed sign-off.
  for (const beat of ["ITS MOM", "10 CENTS A LETTER", "HONK TWICE SO I KNOW THIS WORKED", "LOVE MOM"]) {
    if (!text.includes(beat)) throw new Error(`missing beat: ${beat}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
