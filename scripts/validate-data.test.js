import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { pits } from "../demo/js/data.js";
import { validateData } from "./validate-data.mjs";

describe("validateData", () => {
  it("accepts the current plant dataset", () => {
    assert.deepEqual(validateData(pits), []);
  });

  it("reports invalid pit records", () => {
    const invalidPits = [
      {
        id: "R1-1",
        status: "unknown",
        type: "Unknown type",
        coordinates: null,
        location: { section: "R1", position: "one" },
        name: null,
        remark: { title: "Needs attention" },
        section: "R1",
        position: 1,
        remarks: [],
        overrides: { color: "red" },
      },
      {
        id: "R1-1",
        status: "empty",
        coordinates: { x: 1, y: 2 },
        location: { section: "R1", position: 2 },
        name: { common: "Should not exist", scientific: "" },
        overrides: {},
      },
      {
        status: "healthy",
        coordinates: { x: 1, y: 2 },
        location: { section: "R1", position: 3 },
        name: { common: "Plant", scientific: "" },
      },
      {
        status: "weak",
        coordinates: { x: 1, y: 2 },
        location: { section: "R1", position: 3 },
        name: null,
      },
    ];

    const errors = validateData(invalidPits);

    assert.ok(errors.includes('R1-1: invalid status "unknown"'));
    assert.ok(errors.includes('R1-1: invalid type "Unknown type"'));
    assert.ok(errors.includes("R1-1: missing or invalid coordinates"));
    assert.ok(errors.includes("R1-1: invalid location"));
    assert.ok(errors.includes("R1-1: missing or invalid name"));
    assert.ok(errors.includes("R1-1: invalid remark"));
    assert.ok(errors.includes("R1-1: legacy section field"));
    assert.ok(errors.includes("R1-1: legacy position field"));
    assert.ok(errors.includes("R1-1: legacy remarks field"));
    assert.ok(errors.includes("R1-1: unexpected override property"));
    assert.ok(errors.includes("R1-1: duplicate id"));
    assert.ok(errors.includes("R1-1: empty pit should not have a name"));
    assert.ok(errors.includes("(unknown id): missing id"));
    assert.ok(errors.includes("(unknown id): missing or invalid name"));
    assert.ok(errors.includes("R1-1: empty overrides object"));
  });

  it("reports dataset-level count mismatches", () => {
    const errors = validateData([]);

    assert.ok(errors.includes("Expected 152 pits, found 0"));
    assert.ok(errors.includes("Expected exactly 8 empty pits"));
    assert.ok(errors.includes("Expected exactly 4 weak pits"));
  });
});
