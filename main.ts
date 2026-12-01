// Send X to @hammsyyh_ — entry program (Node 22+, stdlib only).
//
// The post itself is the entry: POST.json at the repo root names the X post
// that carries the native video, and this program copies that file unchanged
// into the output directory, where the house gate reads it. Nothing else is
// scored, so the program does nothing else.
//
// Directory defaults follow the grader layout: the repository is mounted at
// /bot and output goes to /output. Outside the grader, MAKEFUN_BOT_DIR and
// MAKEFUN_OUTPUT_DIR let the same program run against a local checkout.
//
// A note on failure handling: a copy that fails must fail loudly (non-zero
// exit) rather than leave a stale or missing POST.json in the output, because
// the house gate scores whatever the output directory holds. That is why the
// copy is wrapped in try/catch with an explicit exit code instead of letting
// the process end silently.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));
} catch (err) {
  console.error(`could not copy POST.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
