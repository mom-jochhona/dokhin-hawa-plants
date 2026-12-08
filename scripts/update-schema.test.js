import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { afterEach, describe, it } from "node:test";

import { generateData, writeData } from "./update-schema.mjs";

describe("generateData", () => {
  it("adds missing schema fields without mutating the source data", () => {
    const sourcePits = [
      { id: "R1-1", status: "healthy" },
      {
        id: "R1-2",
        status: "empty",
        plantationDate: "20261123",
        observation: { 20261123: "Planted" },
      },
    ];

    const result = generateData(sourcePits);

    assert.deepEqual(sourcePits, [
      { id: "R1-1", status: "healthy" },
      {
        id: "R1-2",
        status: "empty",
        plantationDate: "20261123",
        observation: { 20261123: "Planted" },
      },
    ]);
    assert.match(result, /plantationDate: '20261123'/);
    assert.match(result, /export const STATUS =/);
    assert.match(result, /"plantationDate": ""/);
    assert.match(result, /"observation": \{\}/);
    assert.match(result, /"status": STATUS\.HEALTHY/);
    assert.match(result, /"status": STATUS\.EMPTY/);
    assert.match(result, /"type": PLANT_TYPES\.BIG_TREE/);
  });

  it("rejects pits without a plant type mapping", () => {
    assert.throws(
      () => generateData([{ id: "UNKNOWN-PIT", status: "healthy" }]),
      /Missing plant type for pit "UNKNOWN-PIT"/,
    );
  });

  it("preserves existing schema fields and serializes every supported status", () => {
    const result = generateData([
      {
        id: "R1-1",
        status: "healthy",
        plantationDate: "20260101",
        observation: { 20260101: "Healthy" },
      },
      { id: "R1-2", status: "weak" },
      { id: "R1-3", status: "empty" },
    ]);

    assert.match(result, /"plantationDate": "20260101"/);
    assert.match(result, /"20260101": "Healthy"/);
    assert.match(result, /"status": STATUS\.HEALTHY/);
    assert.match(result, /"status": STATUS\.WEAK/);
    assert.match(result, /"status": STATUS\.EMPTY/);
  });
});

describe("writeData", () => {
  let directory;

  afterEach(async () => {
    if (directory) await rm(directory, { recursive: true, force: true });
  });

  it("writes generated data to the supplied file URL", async () => {
    directory = await mkdtemp(join(tmpdir(), "update-schema-"));
    const outputPath = join(directory, "data.js");

    await writeData(
      [{ id: "R1-1", status: "healthy" }],
      pathToFileURL(outputPath),
    );

    const writtenData = await readFile(outputPath, "utf-8");
    assert.equal(
      writtenData,
      generateData([{ id: "R1-1", status: "healthy" }]),
    );
  });
});
