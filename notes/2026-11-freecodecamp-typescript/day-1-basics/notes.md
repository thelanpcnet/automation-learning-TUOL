# Day 1 notes

Note: the "What I learned" bullets were drafted with AI help and the quiz answers were checked with `tsc --strict`. The sections on where I got stuck and what I use in my tickets are my own.

## What I learned
- Why TypeScript: types are checked before the code runs, so typos and wrong arguments show up in the editor instead of at runtime.
- Basic types: `string`, `number`, `boolean`. TS infers the type from the value, so I only annotate when needed (parameters, return types).
- `any` turns checking off. `unknown` means "not known yet", so I must check it (for example with `typeof`) before using it.
- Literal types and unions of literals: `"passed" | "failed" | "skipped"` allows only those values, so a typo like `"pasd"` is a compile error.
- Object types: `type User = { ... }` names a shape. Missing or extra properties are errors, and `readonly` blocks reassigning.
- Typed arrays: `T[]`, and `readonly T[]` for parameters a function must not change.

## Quiz answers (checked with `tsc --strict`)
1. Error. `let a = "hello"` is inferred as `string`, so `a = 5` is not allowed.
2. No error. `const b` keeps the literal type `"hello"`.
3. Error. `let d` is widened to `string`, and `string` does not fit `"hello"`.
4. Error. `f` is `number[]`, so pushing the string `"4"` fails.
5. Error. `readonly number[]` has no `push`.

## Where I got stuck
- `unknown` versus `any`: at first they looked the same. I had to re-read before I understood that `unknown` must be narrowed before use, while `any` turns checking off completely. Now I prefer `unknown`, for example when parsing a JSON response.

## Something I can use in my Playwright tickets
- Types for Page Objects and test data, plus literal unions. With `type Role = 'admin' | 'editor' | 'viewer'`, writing `role: 'admn'` is an error in the editor. In plain JS I only found it after the test ran wrong and I had to debug.
- Autocomplete for Page Object methods saves me from opening another file to remember a name. When I rename a method, the compiler shows every test that calls it.
