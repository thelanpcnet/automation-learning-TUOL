export {};

// a mix of everything from the 10 lessons
type Status = "passed" | "failed" | "skipped";
type Test = { id: number; title: string; status: Status; durationMs?: number };

// generic + Partial<Record>: group items by a key
function groupBy<T, K extends string>(items: T[], getKey: (item: T) => K): Partial<Record<K, T[]>> {
  const groups: Partial<Record<K, T[]>> = {};
  for (const item of items) {
    const key = getKey(item);
    const list = groups[key] ?? [];
    list.push(item);
    groups[key] = list;
  }
  return groups;
}

const tests: Test[] = [
  { id: 1, title: "Login", status: "passed", durationMs: 120 },
  { id: 2, title: "Search", status: "failed" },
  { id: 3, title: "Export", status: "passed", durationMs: 80 },
];

const byStatus = groupBy(tests, (t) => t.status);
console.log(byStatus.passed?.length, byStatus.skipped?.length);

// union + narrowing + optional property
function duration(t: Test): number {
  return t.durationMs ?? 0;
}
console.log(tests.map(duration));

// generic result type: a union that carries a value or an error
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function parsePort(text: string): Result<number> {
  const port = Number(text);
  if (!Number.isInteger(port)) {
    return { ok: false, error: `not a number: ${text}` };
  }
  return { ok: true, value: port };
}

const result = parsePort("8080");
if (result.ok) {
  console.log(result.value + 1);
} else {
  console.log(result.error);
}
