import test from "node:test";
import assert from "node:assert/strict";

import { getDate, getPitLocation } from "../lib/utils/utils.js";

test("formats a pit location from its section and position", () => {
  assert.equal(
    getPitLocation({ location: { section: "R1", position: 3 } }),
    "R1 / 3",
  );
});

test("formats a valid YYYYMMDD date", () => {
  assert.equal(getDate("20261123"), "Nov 23, 2026");
});

test("formats a leap-day date", () => {
  assert.equal(getDate("20240229"), "Feb 29, 2024");
});

test("returns the original value for a date in the wrong format", () => {
  for (const value of ["2026-11-23", "202611", "not-a-date", ""]) {
    assert.equal(getDate(value), value);
  }
});

test("returns the original value for an impossible calendar date", () => {
  for (const value of ["20260229", "20261131", "20260010", "20261301"]) {
    assert.equal(getDate(value), value);
  }
});
