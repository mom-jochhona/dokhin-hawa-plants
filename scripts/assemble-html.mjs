import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { format } from "prettier";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const templatePath = join(root, "index.template.html");
const outputPath = join(root, "index.html");

export async function assembleHtml(template, rootDirectory = root) {
  const partialsRoot = resolve(rootDirectory, "partials");
  const includePattern = /<!--\s*@include\s+([\w./-]+)\s*-->/g;
  const includes = [...template.matchAll(includePattern)];
  let html = template;

  for (const [placeholder, relativePath] of includes) {
    const partialPath = resolve(rootDirectory, relativePath);
    if (!partialPath.startsWith(partialsRoot + sep)) {
      throw new Error("Invalid HTML partial path: " + relativePath);
    }

    const partial = await readFile(partialPath, "utf-8");
    html = html.replace(placeholder, partial.trimEnd());
  }

  if (/<!--\s*@include\b/.test(html)) {
    throw new Error("Unresolved HTML partial include found.");
  }

  return format(html, { filepath: join(rootDirectory, "index.html") });
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const template = await readFile(templatePath, "utf-8");
  const html = await assembleHtml(template);
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, "utf-8");
  process.stdout.write(
    "Assembled and formatted index.html from HTML partials.\n",
  );
}
