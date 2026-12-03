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

test("assembles component HTML fragments into the template", async () => {
  const directory = await mkdtemp(join(tmpdir(), "html-assembly-"));
  const component = join(directory, "components", "filters");

  try {
    await mkdir(component, { recursive: true });
    await writeFile(
      join(component, "filters.html"),
      '<div class="filters">Filters</div>',
    );
    await mkdir(join(directory, "partials"));
    await writeFile(
      join(directory, "partials", "controls.html"),
      "<!-- @include components/filters/filters.html -->",
    );
    const html = await assembleHtml(
      "<!doctype html>\n<!-- @include partials/controls.html -->",
      directory,
    );

    assert.match(html, /<div class="filters">Filters<\/div>/);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("rejects circular fragment includes", async () => {
  const directory = await mkdtemp(join(tmpdir(), "html-assembly-"));

  try {
    await mkdir(join(directory, "partials"));
    await writeFile(
      join(directory, "partials", "first.html"),
      "<!-- @include partials/second.html -->",
    );
    await writeFile(
      join(directory, "partials", "second.html"),
      "<!-- @include partials/first.html -->",
    );

    await assert.rejects(
      assembleHtml("<!-- @include partials/first.html -->", directory),
      /Circular HTML fragment include/,
    );
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("rejects unresolved fragments", async () => {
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

test("rejects fragment paths outside partials and components directories", async () => {
  const directory = await mkdtemp(join(tmpdir(), "html-assembly-"));
  try {
    await mkdir(join(directory, "partials"));
    await mkdir(join(directory, "components"));
    await assert.rejects(
      assembleHtml("<!-- @include ../index.html -->", directory),
      /Invalid HTML fragment path/,
    );
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
