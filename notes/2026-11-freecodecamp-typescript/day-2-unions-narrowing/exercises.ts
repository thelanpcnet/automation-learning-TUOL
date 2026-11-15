// Day 2 exercises.

// 1. optional properties
export type TestCase = {
  id: number;
  title: string;
  retries?: number;
  error?: string;
};

// no error:   "#1 Login: no error"
// with error: "#2 Search: Timeout (retries: 2)", retries defaults to 0
export function describeFailure(tc: TestCase): string {
  if (tc.error === undefined) {
    return `#${tc.id} ${tc.title}: no error`;
  }
  return `#${tc.id} ${tc.title}: ${tc.error} (retries: ${tc.retries ?? 0})`;
}

// 2. unions and narrowing
// undefined -> 30000, number -> same number, "2s" -> 2000, "250ms" -> 250,
// "1200" -> 1200, anything that is not a number -> 30000
export function parseTimeout(value: string | number | undefined): number {
  const fallback = 30000;
  if (value === undefined) return fallback;
  if (typeof value === "number") return value;
  let parsed: number;
  if (value.endsWith("ms")) {
    parsed = Number(value.slice(0, -2));
  } else if (value.endsWith("s")) {
    parsed = Number(value.slice(0, -1)) * 1000;
  } else {
    parsed = Number(value);
  }
  return Number.isNaN(parsed) ? fallback : parsed;
}

// 3. discriminated union
export type Result =
  | { status: "passed"; durationMs: number }
  | { status: "failed"; durationMs: number; error: string }
  | { status: "skipped"; reason: string };

// passed:  "PASSED in 120ms"
// failed:  "FAILED in 450ms: Timeout"
// skipped: "SKIPPED: flaky"
export function formatResult(r: Result): string {
  switch (r.status) {
    case "passed":
      return `PASSED in ${r.durationMs}ms`;
    case "failed":
      return `FAILED in ${r.durationMs}ms: ${r.error}`;
    case "skipped":
      return `SKIPPED: ${r.reason}`;
    default: {
      const unreachable: never = r;
      return unreachable;
    }
  }
}

// first error message of a failed result, or undefined
export function firstError(results: Result[]): string | undefined {
  for (const r of results) {
    if (r.status === "failed") return r.error;
  }
  return undefined;
}

// sum of durationMs, skipped results count as 0
export function totalDuration(results: Result[]): number {
  let total = 0;
  for (const r of results) {
    if (r.status !== "skipped") total += r.durationMs;
  }
  return total;
}
