export {};

// a union means "one of these types"
type Id = string | number;

let userId: Id = 42;
userId = "abc-1";
// @ts-expect-error boolean is not in the union
userId = true;

// you can only use what all members share, until you narrow
function show(id: Id): string {
  // @ts-expect-error toUpperCase does not exist on number
  return id.toUpperCase();
}

// arrays of a union
const mixed: (string | number)[] = [1, "a", 2];

// T | undefined and T | null are unions too
let found: string | undefined = undefined;
found = "x";

// unions of objects
type Passed = { status: "passed"; durationMs: number };
type Failed = { status: "failed"; durationMs: number; error: string };
type Outcome = Passed | Failed;

function describeOutcome(o: Outcome): string {
  // @ts-expect-error error exists only on Failed
  const e = o.error;
  // status exists on both, so this is fine
  return o.status;
}

// the literal `status` is the discriminant: checking it narrows the type
function errorOf(o: Outcome): string | undefined {
  if (o.status === "failed") {
    return o.error;
  }
  return undefined;
}

console.log(mixed, found, errorOf({ status: "failed", durationMs: 5, error: "boom" }));
console.log(show, describeOutcome);
