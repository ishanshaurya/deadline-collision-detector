// Unit tests for the date and number helpers. No database needed: `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { addDays, fmtDate, fmtDateTime, fmtShort, hours, ratio, toInputDateTime } from "./format.ts";

test("fmtDate shows weekday, day and month", () => {
  assert.equal(fmtDate("2026-12-29 10:30:00"), "Tue 29 Dec");
});

test("fmtDateTime pads hours and minutes", () => {
  assert.equal(fmtDateTime("2026-01-05 09:05:00"), "Mon 5 Jan, 09:05");
});

test("fmtShort drops the weekday", () => {
  assert.equal(fmtShort("2026-03-01 00:00:00"), "1 Mar");
});

test("toInputDateTime fits a datetime-local input", () => {
  assert.equal(toInputDateTime("2026-12-29 10:30:45"), "2026-12-29T10:30");
});

test("ratio shows infinity for no capacity", () => {
  assert.equal(ratio(null), "∞");
  assert.equal(ratio(2), "2x");
});

test("hours keeps whole numbers and rounds the rest", () => {
  assert.equal(hours(3), "3h");
  assert.equal(hours(2.25), "2.3h");
});

test("addDays crosses month and year ends", () => {
  assert.equal(addDays("2026-12-30", 3), "2027-01-02");
});
