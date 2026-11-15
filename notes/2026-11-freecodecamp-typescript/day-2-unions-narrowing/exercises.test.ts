import { test, expect } from "@playwright/test";
import { describeFailure, parseTimeout, formatResult, firstError, totalDuration } from "./exercises";
import type { Result } from "./exercises";

test.describe("exercise 1: describeFailure", () => {
  test("no error", () => {
    expect(describeFailure({ id: 1, title: "Login" })).toBe("#1 Login: no error");
  });
  test("error with retries", () => {
    expect(describeFailure({ id: 2, title: "Search", error: "Timeout", retries: 2 })).toBe(
      "#2 Search: Timeout (retries: 2)",
    );
  });
  test("error without retries", () => {
    expect(describeFailure({ id: 3, title: "Export", error: "Crash" })).toBe("#3 Export: Crash (retries: 0)");
  });
});

test.describe("exercise 2: parseTimeout", () => {
  test("undefined and numbers", () => {
    expect(parseTimeout(undefined)).toBe(30000);
    expect(parseTimeout(1500)).toBe(1500);
  });
  test("strings", () => {
    expect(parseTimeout("2s")).toBe(2000);
    expect(parseTimeout("250ms")).toBe(250);
    expect(parseTimeout("1200")).toBe(1200);
  });
  test("invalid string", () => {
    expect(parseTimeout("abc")).toBe(30000);
  });
});

const results: Result[] = [
  { status: "passed", durationMs: 120 },
  { status: "failed", durationMs: 450, error: "Timeout" },
  { status: "skipped", reason: "flaky" },
];

test.describe("exercise 3: discriminated union", () => {
  test("formatResult", () => {
    expect(formatResult(results[0])).toBe("PASSED in 120ms");
    expect(formatResult(results[1])).toBe("FAILED in 450ms: Timeout");
    expect(formatResult(results[2])).toBe("SKIPPED: flaky");
  });
  test("firstError", () => {
    expect(firstError(results)).toBe("Timeout");
    expect(firstError([results[0], results[2]])).toBeUndefined();
  });
  test("totalDuration", () => {
    expect(totalDuration(results)).toBe(570);
    expect(totalDuration([])).toBe(0);
  });
});
