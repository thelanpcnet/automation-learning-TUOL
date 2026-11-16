export {};

type TestCase = {
  id: number;
  title: string;
  status: "passed" | "failed" | "skipped";
  retries?: number;
};

// Partial: every property becomes optional (good for "changes" or "updates")
function update(tc: TestCase, changes: Partial<TestCase>): TestCase {
  return { ...tc, ...changes };
}
const base: TestCase = { id: 1, title: "Login", status: "passed" };
console.log(update(base, { title: "Login v2" }));

// Required: every property becomes required
// @ts-expect-error retries is required now
const strict: Required<TestCase> = { id: 1, title: "a", status: "passed" };

// Pick: keep only some properties. Omit: remove some properties
type Summary = Pick<TestCase, "id" | "title">;
type WithoutId = Omit<TestCase, "id">;
const summary: Summary = { id: 1, title: "Login" };
const withoutId: WithoutId = { title: "Login", status: "failed" };

// Readonly: no reassigning properties
const frozen: Readonly<TestCase> = { id: 2, title: "Search", status: "failed" };
// @ts-expect-error readonly
frozen.title = "Other";

// Record: an object with known keys and one value type
type StatusCount = Record<TestCase["status"], number>;
const counts: StatusCount = { passed: 1, failed: 0, skipped: 0 };
// @ts-expect-error skipped is missing
const incomplete: StatusCount = { passed: 1, failed: 0 };

// ReturnType: the type a function returns
function makeUser() {
  return { id: 1, name: "Lan" };
}
type MadeUser = ReturnType<typeof makeUser>;
const user: MadeUser = { id: 2, name: "Tuol" };

console.log(strict, summary, withoutId, counts, incomplete, user);
