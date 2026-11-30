# Day 3 notes

Note: the "What I learned" bullets were drafted with AI help and the quiz answers were checked with `tsc --strict`. The sections on where I got stuck and what I use in my tickets are my own.

## What I learned
- Utility types build new types from existing ones: `Partial` (all optional), `Required`, `Pick` (keep some keys), `Omit` (remove some keys), `Readonly`, `Record<Keys, Value>`, `ReturnType`.
- Generics: `<T>` is a placeholder so one function works for many types and still keeps the type (`firstOf<T>(items: T[]): T | undefined`).
- Constraints: `T extends { length: number }` limits what T can be. `K extends keyof T` makes sure K is a real key.
- A generic union like `Result<T>` can carry either a value or an error, and narrowing on `ok` tells me which.

## Quiz answers
1. Error. `Partial` makes `name` optional, so `a.name` may be `undefined`.
2. Error. `Omit<A, "id">` removes `id`, so the object literal has an unknown property.
3. Error. `T` has no constraint, so TS does not know it has `length`. Use `T extends { length: number }`.

## Where I got stuck
- Generics: the `<T>` syntax was hard to picture at first. It only became familiar when I wrote small functions myself, like `function first<T>(arr: T[]): T | undefined`.

## Something I can use in my Playwright tickets
- Generic helpers instead of one copy per type, like `first<T>` or `groupBy`.
- I have not yet used `Partial`, `Pick` or `Omit` in real tickets, so I have nothing to add there.
