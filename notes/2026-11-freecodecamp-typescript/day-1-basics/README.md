# Day 1

Lessons 1-5: why TypeScript, basic types, literal types, object types, typed arrays.

Examples are in `01` to `05`. Lines with `@ts-expect-error` are errors on purpose.
Exercises are in `exercises.ts`, checked by `exercises.test.ts`.

1. `describeRun`: add types
2. `TestStatus` and `statusIcon`
3. `TestCase` and `summarize`
4. `totalDuration`, `titlesOf`, `countByStatus`, `slowest`

Quiz: does TS report an error? Why?
```ts
let a = "hello"; a = 5;
const b = "hello"; const c: "hello" = b;
let d = "hello"; const e: "hello" = d;
const f = [1, 2, 3]; f.push("4");
const g: readonly number[] = [1, 2]; g.push(3);
```
