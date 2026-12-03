import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { format } from "prettier";
import { assembleHtml } from "../scripts/assemble-html.mjs";

test("assembles HTML partials into the template", async () => {
  const directory = await mkdtemp(join(tmpdir(), "html-assembly-"));
  const partials = join(directory, "partials");

  try {
    await mkdir(partials);
    await writeFile(join(partials, "header.html"), "<header>Header</header>");
    const html = await assembleHtml(
      "<!doctype html>\n<!-- @include partials/header.html -->",
      directory,
    );

    assert.equal(html, "<!doctype html>\n<header>Header</header>\n");
    assert.equal(
      html,
      await format(html, { filepath: join(directory, "index.html") }),
    );
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("rejects unresolved partials", async () => {
  const directory = await mkdtemp(join(tmpdir(), "html-assembly-"));
  try {
    await mkdir(join(directory, "partials"));
    await assert.rejects(
      assembleHtml("<!-- @include partials/missing.html -->", directory),
      /ENOENT/,
    );
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("rejects partial paths outside the partials directory", async () => {
  const directory = await mkdtemp(join(tmpdir(), "html-assembly-"));
  try {
    await mkdir(join(directory, "partials"));
    await assert.rejects(
      assembleHtml("<!-- @include ../index.html -->", directory),
      /Invalid HTML partial path/,
    );
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
