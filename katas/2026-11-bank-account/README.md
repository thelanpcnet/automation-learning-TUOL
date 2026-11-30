# 2026-11-bank-account

## What I tried
Wrote the class test by test. One private `isOpen` flag and one `funds` field, with a single `assertOpen()` check used by every method.

## What I learned
A getter can throw too, so even reading `balance` on a closed account needs the guard. Checking the amount before touching the state keeps a failed withdraw from changing the balance.

## What I would do differently
Add a custom error class so tests can check the reason, not just `toThrow()`. Also reject NaN and Infinity, which the tests do not cover.
