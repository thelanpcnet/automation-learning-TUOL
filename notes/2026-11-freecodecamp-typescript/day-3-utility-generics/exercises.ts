// Day 3 exercises.

export type TestStatus = "passed" | "failed" | "skipped";

export type TestCase = {
  id: number;
  title: string;
  status: TestStatus;
  durationMs: number;
  retries?: number;
};

// 1. Partial: return a new object with the changes applied, do not mutate the original
export function updateTestCase(tc: TestCase, changes: Partial<TestCase>): TestCase {
  return { ...tc, ...changes };
}

// 2. Pick: only id, title and status
export type TestSummary = Pick<TestCase, "id" | "title" | "status">;
export function toSummary(tc: TestCase): TestSummary {
  return { id: tc.id, title: tc.title, status: tc.status };
}

// 3. Record: { passed: 2, failed: 1, skipped: 1 }
export function countByStatus(cases: readonly TestCase[]): Record<TestStatus, number> {
  const counts: Record<TestStatus, number> = { passed: 0, failed: 0, skipped: 0 };
  for (const c of cases) {
    counts[c.status] += 1;
  }
  return counts;
}

// 4. generics
export function firstOf<T>(items: readonly T[]): T | undefined {
  return items[0];
}

// groupBy(cases, c => c.status) -> { passed: [...], failed: [...] }, keys with no items are missing
export function groupBy<T, K extends string>(
  items: readonly T[],
  getKey: (item: T) => K,
): Partial<Record<K, T[]>> {
  const groups: Partial<Record<K, T[]>> = {};
  for (const item of items) {
    const key = getKey(item);
    const list = groups[key] ?? [];
    list.push(item);
    groups[key] = list;
  }
  return groups;
}

// pluck(cases, "title") -> string[]
export function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

// 5. a generic result type
export type Result<T> = { ok: true; value: T } | { ok: false; error: string };

// "42" -> { ok: true, value: 42 }, "abc" or "4.5" -> { ok: false, error: "not a number: abc" }
export function parseIntResult(text: string): Result<number> {
  const n = Number(text);
  if (text.trim() === "" || !Number.isInteger(n)) {
    return { ok: false, error: `not a number: ${text}` };
  }
  return { ok: true, value: n };
}

export function unwrapOr<T>(result: Result<T>, fallback: T): T {
  return result.ok ? result.value : fallback;
}
