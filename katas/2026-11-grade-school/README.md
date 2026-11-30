# 2026-11-grade-school

## What I tried
Stored students in a `Map<grade, names[]>`, sorted on add. Adding an existing name removes it from the old grade first.

## What I learned
Returning the internal arrays lets callers change the school by accident, so `roster()` and `grade()` return copies. An empty grade must be removed or the roster shows a ghost entry.

## What I would do differently
Keep a name-to-grade map for an O(1) move, and sort when reading instead of on every add.
