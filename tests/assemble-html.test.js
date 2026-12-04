import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { format } from "prettier";
import { assembleHtml } from "../scripts/assemble-html.mjs";

test("assembles component HTML fragments into the template", async () => {
  const directory = await mkdtemp(join(tmpdir(), "html-assembly-"));
  const component = join(directory, "components", "header");

  try {
    await mkdir(component, { recursive: true });
    await writeFile(join(component, "header.html"), "<header>Header</header>");

    const html = await assembleHtml(
      "<!doctype html>\n<!-- @include components/header/header.html -->",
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

test("assembles reusable component HTML fragments from lib/components", async () => {
  const directory = await mkdtemp(join(tmpdir(), "html-assembly-"));
  const component = join(directory, "lib", "components", "filters");

  try {
    await mkdir(component, { recursive: true });
    await writeFile(
      join(component, "filters.html"),
      '<div class="filters">Filters</div>',
    );

    const html = await assembleHtml(
      "<!doctype html>\n<!-- @include lib/components/filters/filters.html -->",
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
    await mkdir(join(directory, "components", "header"), { recursive: true });
    await writeFile(
      join(directory, "components", "header", "first.html"),
      "<!-- @include components/header/second.html -->",
    );
    await writeFile(
      join(directory, "components", "header", "second.html"),
      "<!-- @include components/header/first.html -->",
    );

    await assert.rejects(
      assembleHtml("<!-- @include components/header/first.html -->", directory),
      /Circular HTML fragment include/,
    );
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("rejects unresolved fragments", async () => {
  const directory = await mkdtemp(join(tmpdir(), "html-assembly-"));

  try {
    await mkdir(join(directory, "components", "header"), { recursive: true });

    await assert.rejects(
      assembleHtml(
        "<!-- @include components/header/missing.html -->",
        directory,
      ),
      /ENOENT/,
    );
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("rejects fragment paths outside components and lib/components", async () => {
  const directory = await mkdtemp(join(tmpdir(), "html-assembly-"));

  try {
    await mkdir(join(directory, "components"), { recursive: true });
    await mkdir(join(directory, "lib", "components"), { recursive: true });

    await assert.rejects(
      assembleHtml("<!-- @include ../index.html -->", directory),
      /Invalid HTML fragment path/,
    );
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
