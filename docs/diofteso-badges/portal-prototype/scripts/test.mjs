import { build } from "esbuild";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const temporary = await mkdtemp(join(tmpdir(), "diofteso-preview-check-"));
try {
  const file = join(temporary, "workflow.mjs");
  await build({
    entryPoints: ["tests/workflow.test.tsx"],
    outfile: file,
    bundle: true,
    platform: "node",
    format: "esm",
    jsx: "automatic",
    logLevel: "warning",
    banner: {
      js: "import { createRequire as previewCreateRequire } from 'node:module'; const require = previewCreateRequire(import.meta.url);",
    },
  });
  const result = spawnSync(process.execPath, [file], { stdio: "inherit" });
  process.exitCode = result.status ?? 1;
} finally {
  // Only remove the exact temporary directory created by this process.
  await rm(temporary, { recursive: true, force: true });
}
