import { build } from "esbuild";
import { cp, copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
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

await Promise.all([
  build({
    entryPoints: [join(demo, "css/styles.css")],
    bundle: true,
    outfile: join(output, "style.css"),
  }),
  build({
    entryPoints: [join(demo, "js/app.js")],
    bundle: true,
    format: "esm",
    external: ["./data.js"],
    outfile: join(output, "app.js"),
  }),
]);

await copyFile(join(demo, "js/data.js"), join(output, "data.js"));
await cp(join(demo, "images"), join(output, "images"), { recursive: true });

console.log("Built demo application in dist/");
