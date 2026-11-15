# Day 2

Lessons 6-8: optional properties, unions, type narrowing.

Examples are in `01` to `03`. Lines with `@ts-expect-error` are errors on purpose.
Exercises are in `exercises.ts`, checked by `exercises.test.ts`.

1. `describeFailure`: optional `error` and `retries`
2. `parseTimeout`: `string | number | undefined`
3. `Result` union with `formatResult`, `firstError`, `totalDuration`

Quiz: does TS report an error? Why?
```ts
type A = { name: string; nick?: string };
const a: A = { name: "x" }; a.nick.length;
let b: string | number = "x"; b.toFixed();
function f(v: string | number) { if (typeof v === "string") return v; return v.length; }
```
