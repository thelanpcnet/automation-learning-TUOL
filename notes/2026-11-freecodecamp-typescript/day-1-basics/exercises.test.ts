import { test, expect } from "@playwright/test";
import {
  describeRun,
  statusIcon,
  summarize,
  totalDuration,
  titlesOf,
  countByStatus,
  slowest,
} from "./exercises";
import type { TestCase } from "./exercises";

const cases: TestCase[] = [
  { id: 1, title: "Login works", status: "passed", durationMs: 120 },
  { id: 2, title: "Search", status: "failed", durationMs: 450 },
  { id: 3, title: "Export", status: "skipped", durationMs: 0 },
  { id: 4, title: "Logout", status: "passed", durationMs: 80 },
];

test.describe("exercise 1: describeRun", () => {
  test("marks nightly runs", () => {
    expect(describeRun("Smoke", 8, 10, true)).toBe("Smoke: 8/10 (nightly)");
  });
  test("omits the suffix otherwise", () => {
    expect(describeRun("Smoke", 8, 10, false)).toBe("Smoke: 8/10");
  });
});

test.describe("exercise 2: statusIcon", () => {
  test("maps each status", () => {
    expect(statusIcon("passed")).toBe("PASS");
    expect(statusIcon("failed")).toBe("FAIL");
    expect(statusIcon("skipped")).toBe("SKIP");
  });
});

test.describe("exercise 3: summarize", () => {
  test("formats a test case", () => {
    expect(summarize(cases[0])).toBe("#1 Login works [PASS] 120ms");
    expect(summarize(cases[1])).toBe("#2 Search [FAIL] 450ms");
  });
});

test.describe("exercise 4: arrays", () => {
  test("totalDuration", () => {
    expect(totalDuration(cases)).toBe(650);
    expect(totalDuration([])).toBe(0);
  });
  test("titlesOf", () => {
    expect(titlesOf(cases)).toEqual(["Login works", "Search", "Export", "Logout"]);
  });
  test("countByStatus", () => {
    expect(countByStatus(cases)).toEqual({ passed: 2, failed: 1, skipped: 1 });
    expect(countByStatus([])).toEqual({ passed: 0, failed: 0, skipped: 0 });
  });
  test("slowest", () => {
    expect(slowest(cases)).toBe(cases[1]);
    expect(slowest([])).toBeUndefined();
  });
});
