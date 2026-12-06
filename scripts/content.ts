/**
 * Rebuilds the site's content collections from the CMS-neutral seed
 * (cms/seed/groundzero.ts) through Trix's own pipeline:
 *
 *   seed → cms/seed/groundzero.json → scripts/cms/import.ts json
 *        → scripts/cms/write.ts → src/content/** + src/content/collections.ts
 *
 * Media in cms/media is served on 127.0.0.1:8787 while write.ts copies it into
 * src/assets/cms/<collection>/ (Astro optimises it from there).
 *
 *   npm run content
 */
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
import { spawn } from "node:child_process";

const root = process.cwd();
const media = join(root, "cms/media");
const types: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

const server = createServer((req, res) => {
  const file = join(media, decodeURIComponent((req.url ?? "/").split("?")[0]));
  if (!file.startsWith(media) || !existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, {
    "content-type":
      types[extname(file).toLowerCase()] ?? "application/octet-stream",
  });
  res.end(readFileSync(file));
});

// Asynchronous, so this process keeps serving media while the child runs.
const run = (args: string[]) =>
  new Promise<void>((resolve, reject) => {
    const child = spawn(process.execPath, args, {
      stdio: "inherit",
      cwd: root,
    });
    child.on("exit", (code) =>
      code === 0
        ? resolve()
        : reject(new Error(`${args[0]} exited with ${code}`)),
    );
  });

server.listen(8787, "127.0.0.1", async () => {
  try {
    await run(["cms/seed/groundzero.ts"]);
    await run([
      "scripts/cms/import.ts",
      "json",
      "--file",
      "cms/seed/groundzero.json",
    ]);
    await run([
      "scripts/cms/write.ts",
      "--input",
      ".trix/cms/json.json",
      "--route",
      "cars=/cars",
    ]);
  } catch (e) {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  } finally {
    server.close();
  }
});
