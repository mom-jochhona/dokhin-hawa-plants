import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { format } from "prettier";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const templatePath = join(root, "index.template.html");
const outputPath = join(root, "index.html");

export async function assembleHtml(template, rootDirectory = root) {
  const allowedRoots = ["components", "lib/components"].map((directory) =>
    resolve(rootDirectory, directory),
  );
  const includePattern = /<!--\s*@include\s+([\w./-]+)\s*-->/g;

  async function expandFragments(html, includedPaths = []) {
    const includes = [...html.matchAll(includePattern)];

    for (const [placeholder, relativePath] of includes) {
      const fragmentPath = resolve(rootDirectory, relativePath);
      const isAllowed = allowedRoots.some((allowedRoot) =>
        fragmentPath.startsWith(allowedRoot + sep),
      );

      if (!isAllowed) {
        throw new Error("Invalid HTML fragment path: " + relativePath);
      }

      if (includedPaths.includes(fragmentPath)) {
        throw new Error("Circular HTML fragment include: " + relativePath);
      }

      const fragment = await readFile(fragmentPath, "utf-8");
      const expandedFragment = await expandFragments(fragment, [
        ...includedPaths,
        fragmentPath,
      ]);
      html = html.replace(placeholder, expandedFragment.trimEnd());
    }

    return html;
  }

  const html = await expandFragments(template);

  if (/<!--\s*@include\b/.test(html)) {
    throw new Error("Unresolved HTML fragment include found.");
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
    "Assembled and formatted index.html from HTML fragments.\n",
  );
}
