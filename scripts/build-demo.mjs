import { cp, copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { assembleHtml } from "./assemble-html.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const demo = join(root, "demo");
const output = join(root, "dist");

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

const template = await readFile(join(demo, "index.template.html"), "utf-8");
const html = await assembleHtml(template);
await writeFile(join(output, "index.html"), html, "utf-8");

const esbuild = ["--yes", "esbuild@0.25.12"];

execFileSync(
  "npx",
  [
    ...esbuild,
    join(demo, "css/styles.css"),
    "--bundle",
    "--outfile=dist/style.css",
  ],
  { cwd: root, stdio: "inherit" },
);

execFileSync(
  "npx",
  [
    ...esbuild,
    join(demo, "js/app.js"),
    "--bundle",
    "--format=esm",
    "--external:./data.js",
    "--outfile=dist/app.js",
  ],
  { cwd: root, stdio: "inherit" },
);

await copyFile(join(demo, "js/data.js"), join(output, "data.js"));
await cp(join(demo, "images"), join(output, "images"), { recursive: true });
await mkdir(join(output, "components/map"), { recursive: true });
await copyFile(
  join(demo, "components/map/plantation-map.svg"),
  join(output, "components/map/plantation-map.svg"),
);

console.log("Built demo application in dist/");
