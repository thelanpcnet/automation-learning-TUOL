# Day 2 notes

Note: the "What I learned" bullets were drafted with AI help and the quiz answers were checked with `tsc --strict`. The sections on where I got stuck and what I use in my tickets are my own.

## What I learned
- Optional properties: `retries?: number` means the type is `number | undefined`, so I must handle the missing case. `??` gives a default, `?.` stops safely when the value is missing.
- Unions: `A | B` means one of them. I can only use what both share until I narrow.
- Type narrowing: inside an `if`, TS narrows the type. Tools: `typeof`, truthiness, `===`, `in`, `instanceof`, `Array.isArray`.
- Discriminated unions: a shared literal property (like `status`) tells TS which member I have. A `switch` with a `never` check in `default` breaks at compile time if I forget a case.

## Quiz answers
1. Error. `nick` is optional, so `a.nick` may be `undefined` (`possibly 'undefined'`).
2. Error, at compile time. `toFixed` exists only on `number`, and a union only allows the members shared by all its parts. After the assignment of `"x"`, TS narrows `b` to `string` (control flow analysis), so the message says `Property 'toFixed' does not exist on type 'string'`. Either way it is an error. Fix: `if (typeof b === 'number') { b.toFixed(); }`.
3. Error. The `typeof v === "string"` branch returns early, so after it `v` is `number`, and `number` has no `length`.

## Where I got stuck
- Quiz 2 (`let b: string | number = "x"; b.toFixed();`): my first guess was wrong. I thought it would fail at runtime because a string has no `toFixed`, and I did not see that TypeScript already reports it at compile time.

## Something I can use in my Playwright tickets
- The same `typeof b === 'number'` check fixes the quiz 2 error when I really need `toFixed`. I use this kind of narrowing whenever a value can have more than one type.
