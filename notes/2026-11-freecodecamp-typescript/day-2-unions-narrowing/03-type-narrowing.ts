export {};

// typeof
function pad(value: string | number): string {
  if (typeof value === "number") {
    return value.toFixed(1);
  }
  return value.trim(); // here TS knows it is a string
}
console.log(pad(3), pad("  hi "));

// truthiness
function lengthOf(text?: string): number {
  if (!text) return 0;
  return text.length;
}
console.log(lengthOf(), lengthOf("abc"));

// equality
function sameKind(a: string | number, b: string | boolean): boolean {
  if (a === b) {
    // only string is common to both
    return a.length === b.length;
  }
  return false;
}
console.log(sameKind("a", "a"));

// the in operator
type Circle = { radius: number };
type Square = { side: number };
function area(shape: Circle | Square): number {
  if ("radius" in shape) {
    return Math.PI * shape.radius ** 2;
  }
  return shape.side ** 2;
}
console.log(area({ radius: 1 }), area({ side: 2 }));

// instanceof and unknown
function messageOf(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return "unknown error";
}
console.log(messageOf(new Error("boom")), messageOf("text"), messageOf(5));

// Array.isArray
function toList(value: string | string[]): string[] {
  return Array.isArray(value) ? value : [value];
}
console.log(toList("a"), toList(["a", "b"]));

// switch on a discriminant, with an exhaustive check
type Passed = { status: "passed"; durationMs: number };
type Failed = { status: "failed"; error: string };
type Skipped = { status: "skipped"; reason: string };
type Outcome = Passed | Failed | Skipped;

function format(o: Outcome): string {
  switch (o.status) {
    case "passed":
      return `ok ${o.durationMs}ms`;
    case "failed":
      return `failed: ${o.error}`;
    case "skipped":
      return `skipped: ${o.reason}`;
    default: {
      // if you add a new status and forget a case, this line becomes a compile error
      const unreachable: never = o;
      return unreachable;
    }
  }
}
console.log(format({ status: "skipped", reason: "flaky" }));

// narrowing is lost outside the check
function broken(value: string | number): number {
  if (typeof value === "string") {
    return value.length;
  }
  // @ts-expect-error value is number here, not string
  return value.length;
}
console.log(broken("abc"));
