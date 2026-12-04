import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { assembleHtml } from "./assemble-html.mjs";

async function fixture() {
  const root = await mkdtemp(join(tmpdir(), "html-assembly-"));
  const demo = join(root, "demo");
  await mkdir(demo, { recursive: true });
  return { root, demo };
}

test("assembles demo component fragments", async () => {
  const { root, demo } = await fixture();

  try {
    await mkdir(join(demo, "components/header"), { recursive: true });
    await writeFile(
      join(demo, "components/header/header.html"),
      "<header>Header</header>",
    );
    const html = await assembleHtml(
      "<!-- @include components/header/header.html -->",
      demo,
    );
    assert.match(html, /<header>Header<\/header>/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("assembles reusable fragments from root lib", async () => {
  const { root, demo } = await fixture();

  try {
    await mkdir(join(root, "lib/components/filters"), { recursive: true });
    await writeFile(
      join(root, "lib/components/filters/filters.html"),
      "<div>Filters</div>",
    );
    const html = await assembleHtml(
      "<!-- @include ../lib/components/filters/filters.html -->",
      demo,
    );
    assert.match(html, /<div>Filters<\/div>/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("rejects circular fragment includes", async () => {
  const { root, demo } = await fixture();

  try {
    await mkdir(join(demo, "components/header"), { recursive: true });
    await writeFile(
      join(demo, "components/header/first.html"),
      "<!-- @include components/header/second.html -->",
    );
    await writeFile(
      join(demo, "components/header/second.html"),
      "<!-- @include components/header/first.html -->",
    );
    await assert.rejects(
      assembleHtml("<!-- @include components/header/first.html -->", demo),
      /Circular HTML fragment include/,
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("rejects include paths outside allowed component directories", async () => {
  const { root, demo } = await fixture();

  try {
    await assert.rejects(
      assembleHtml("<!-- @include ../../outside.html -->", demo),
      /Invalid HTML fragment path/,
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
