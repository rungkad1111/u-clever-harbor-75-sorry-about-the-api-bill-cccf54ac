// u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac entry: the one line a coding
// agent sends its human after burning the whole month's API budget overnight.
// The grader provides /output; MAKEFUN_OUTPUT_DIR redirects it for local runs.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The month's API budget is gone, spent in one night. I would like to note the code compiled first.";

// The competition's gate: 1-140 characters, at most 20 words. Refuse to emit an
// entry that would fail it rather than silently submitting an invalid line.
const chars = [...line].length;
const words = line.trim().split(/\s+/).length;
if (chars < 1 || chars > 140 || words > 20) {
  throw new Error(`entry violates the gate: ${chars} chars, ${words} words`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
