import { test, expect } from "@playwright/test";
import {
  updateTestCase,
  toSummary,
  countByStatus,
  firstOf,
  groupBy,
  pluck,
  parseIntResult,
  unwrapOr,
} from "./exercises";
import type { TestCase } from "./exercises";

const cases: TestCase[] = [
  { id: 1, title: "Login works", status: "passed", durationMs: 120 },
  { id: 2, title: "Search", status: "failed", durationMs: 450, retries: 2 },
  { id: 3, title: "Export", status: "skipped", durationMs: 0 },
  { id: 4, title: "Logout", status: "passed", durationMs: 80 },
];

test.describe("exercise 1: updateTestCase", () => {
  test("applies changes without mutating", () => {
    const updated = updateTestCase(cases[0], { title: "Login v2", durationMs: 100 });
    expect(updated).toEqual({ id: 1, title: "Login v2", status: "passed", durationMs: 100 });
    expect(cases[0].title).toBe("Login works");
  });
});

test.describe("exercise 2: toSummary", () => {
  test("keeps only id, title, status", () => {
    expect(toSummary(cases[1])).toEqual({ id: 2, title: "Search", status: "failed" });
  });
});

test.describe("exercise 3: countByStatus", () => {
  test("counts", () => {
    expect(countByStatus(cases)).toEqual({ passed: 2, failed: 1, skipped: 1 });
    expect(countByStatus([])).toEqual({ passed: 0, failed: 0, skipped: 0 });
  });
});

test.describe("exercise 4: generics", () => {
  test("firstOf", () => {
    expect(firstOf([1, 2])).toBe(1);
    expect(firstOf(["a"])).toBe("a");
    expect(firstOf([])).toBeUndefined();
  });
  test("groupBy", () => {
    expect(groupBy(cases, (c) => c.status)).toEqual({
      passed: [cases[0], cases[3]],
      failed: [cases[1]],
      skipped: [cases[2]],
    });
    expect(groupBy([], (c: TestCase) => c.status)).toEqual({});
  });
  test("pluck", () => {
    expect(pluck(cases, "title")).toEqual(["Login works", "Search", "Export", "Logout"]);
    expect(pluck(cases, "id")).toEqual([1, 2, 3, 4]);
  });
});

test.describe("exercise 5: Result", () => {
  test("parseIntResult", () => {
    expect(parseIntResult("42")).toEqual({ ok: true, value: 42 });
    expect(parseIntResult("abc")).toEqual({ ok: false, error: "not a number: abc" });
    expect(parseIntResult("4.5")).toEqual({ ok: false, error: "not a number: 4.5" });
  });
  test("unwrapOr", () => {
    expect(unwrapOr(parseIntResult("7"), 0)).toBe(7);
    expect(unwrapOr(parseIntResult("x"), 0)).toBe(0);
  });
});
