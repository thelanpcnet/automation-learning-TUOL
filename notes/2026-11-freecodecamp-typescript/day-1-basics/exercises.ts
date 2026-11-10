// Day 1 solutions. Look only after you finished your own version (or after 20 min stuck).

export function describeRun(name: string, passed: number, total: number, isNightly: boolean): string {
  return `${name}: ${passed}/${total}${isNightly ? " (nightly)" : ""}`;
}

export type TestStatus = "passed" | "failed" | "skipped";

export function statusIcon(status: TestStatus): string {
  const icons = { passed: "PASS", failed: "FAIL", skipped: "SKIP" };
  return icons[status];
}

// @ts-expect-error "pending" is not a TestStatus
statusIcon("pending");

export type TestCase = {
  id: number;
  title: string;
  status: TestStatus;
  durationMs: number;
};

export function summarize(tc: TestCase): string {
  return `#${tc.id} ${tc.title} [${statusIcon(tc.status)}] ${tc.durationMs}ms`;
}

export function totalDuration(cases: TestCase[]): number {
  return cases.reduce((sum, c) => sum + c.durationMs, 0);
}

export function titlesOf(cases: readonly TestCase[]): string[] {
  return cases.map((c) => c.title);
}

export function countByStatus(cases: TestCase[]): { passed: number; failed: number; skipped: number } {
  const counts = { passed: 0, failed: 0, skipped: 0 };
  for (const c of cases) {
    counts[c.status] += 1;
  }
  return counts;
}

export function slowest(cases: TestCase[]): TestCase | undefined {
  let best: TestCase | undefined;
  for (const c of cases) {
    if (best === undefined || c.durationMs > best.durationMs) {
      best = c;
    }
  }
  return best;
}
