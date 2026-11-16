# Day 3

Lessons 9-10: utility types, generics. Then a short review of all 10 lessons (`03-review.ts`).

Examples are in `01` to `03`. Lines with `@ts-expect-error` are errors on purpose.
Exercises are in `exercises.ts`, checked by `exercises.test.ts`.

1. `updateTestCase`: `Partial`
2. `TestSummary` and `toSummary`: `Pick`
3. `countByStatus`: `Record`
4. `firstOf`, `groupBy`, `pluck`: generics
5. `Result<T>`, `parseIntResult`, `unwrapOr`

Quiz: does TS report an error? Why?
```ts
type A = { id: number; name: string };
const a: Partial<A> = {}; a.name.length;
const b: Omit<A, "id"> = { id: 1, name: "x" };
function f<T>(x: T) { return x.length; }
```
