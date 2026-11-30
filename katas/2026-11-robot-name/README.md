# 2026-11-robot-name

## What I tried
Generated random names (2 letters + 3 digits) and kept every used name in a static `Set`. The name is created lazily on first read.

## What I learned
Reset must never reuse an old name, so the old name stays in the Set. Retrying until the name is free is fine here (676,000 possible names), but it would get slow near the limit, so I added a hard stop.

## What I would do differently
Use a shuffled counter instead of random retry, so cost stays flat. Inject the random function so a test can force a collision.
