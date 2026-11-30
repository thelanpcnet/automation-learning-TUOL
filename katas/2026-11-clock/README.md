# 2026-11-clock

## What I tried
Stored the time as total minutes in a day and normalised with a positive modulo. `plus` and `minus` return a new Clock.

## What I learned
JavaScript `%` can return negative numbers, so `((x % n) + n) % n` is needed for negative hours and minutes. An immutable object makes the 'does not change the original' test pass for free. Not reviewed by a teammate yet.

## What I would do differently
Ask a teammate to review it, as the plan requires. Reject non-integer input.
