import assert from "node:assert/strict";
import test from "node:test";

import { pits, STATUS, STATUS_STYLES } from "./data.js";

test("exports the supported pit statuses and their styles", () => {
  assert.deepEqual(Object.values(STATUS), ["healthy", "weak", "empty"]);
  assert.deepEqual(
    Object.keys(STATUS_STYLES).sort(),
    Object.values(STATUS).sort(),
  );

  for (const style of Object.values(STATUS_STYLES)) {
    assert.equal(typeof style.fill, "string");
    assert.equal(typeof style.stroke, "string");
  }
});

test("exports 152 pits with unique, non-empty identifiers", () => {
  assert.ok(Array.isArray(pits));
  assert.equal(pits.length, 152);

  const ids = pits.map((pit) => pit.id);

  assert.ok(ids.every((id) => typeof id === "string" && id.length > 0));
  assert.equal(new Set(ids).size, ids.length);
});

test("every pit has valid status, location, coordinates, and photos", () => {
  const validStatuses = Object.values(STATUS);

  for (const pit of pits) {
    assert.ok(validStatuses.includes(pit.status), `${pit.id}: invalid status`);

    assert.equal(typeof pit.location.section, "string");
    assert.ok(pit.location.section.length > 0);
    assert.ok(Number.isInteger(pit.location.position));

    assert.ok(Number.isFinite(pit.coordinates.x));
    assert.ok(Number.isFinite(pit.coordinates.y));

    assert.ok(Array.isArray(pit.photos));
    assert.ok(pit.photos.every((photo) => typeof photo === "string"));
  }
});

test("the dataset contains the expected number of empty and weak pits", () => {
  assert.equal(pits.filter((pit) => pit.status === STATUS.EMPTY).length, 8);
  assert.equal(pits.filter((pit) => pit.status === STATUS.WEAK).length, 6);
});

test("empty pits do not have plant names", () => {
  const emptyPits = pits.filter((pit) => pit.status === STATUS.EMPTY);

  assert.ok(emptyPits.length > 0);

  for (const pit of emptyPits) {
    assert.equal("name" in pit, false, `${pit.id}: empty pit has a name`);
  }
});

test("occupied pits have common and scientific plant names", () => {
  const occupiedPits = pits.filter((pit) => pit.status !== STATUS.EMPTY);

  for (const pit of occupiedPits) {
    assert.equal(
      typeof pit.name?.common,
      "string",
      `${pit.id}: missing common name`,
    );
    assert.equal(
      typeof pit.name?.scientific,
      "string",
      `${pit.id}: missing scientific name`,
    );
  }
});

test("optional remarks and visual overrides follow the data contract", () => {
  for (const pit of pits) {
    if (pit.remark !== undefined) {
      assert.equal(typeof pit.remark.title, "string");
      assert.equal(typeof pit.remark.titleColor, "string");
      assert.equal(typeof pit.remark.text, "string");
    }

    if (pit.overrides !== undefined) {
      assert.ok(Object.keys(pit.overrides).length > 0);
      assert.ok(
        Object.keys(pit.overrides).every((key) =>
          ["fill", "stroke"].includes(key),
        ),
      );
    }
  }
});
