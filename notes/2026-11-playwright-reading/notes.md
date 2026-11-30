# Playwright reading, November 2026

| Item | Read? | Time |
| --- | --- | --- |
| MS Learn: first end-to-end Playwright test | Yes | 64 min |
| Playwright docs: Best practices | Yes | 30 min |
| Playwright docs: Trace viewer | Yes, basic use so far | 30 min |

## MS Learn: first end-to-end test
- What I remember most is auto-waiting. I thought I had to add a wait before every click, but Playwright waits until the element is visible, enabled and stable. Together with `expect` that retries, my first test was shorter and more stable than I expected.
- Tests are `async` functions, so a missing `await` is the most common mistake. TypeScript and the ESLint rule `no-floating-promises` catch it, so the new TypeScript knowledge and Playwright fit well together.

## Best practices (what I use or will use in my PRs)
- User-facing locators: `getByRole`, `getByLabel`, `getByText` instead of long CSS/XPath. Tests break less when the DOM structure changes.
- Web-first assertions: `await expect(locator).toBeVisible()` instead of reading a value and comparing it. It retries until the timeout, so I can drop `waitForTimeout`.
- Independent tests: each test prepares its own data and does not depend on the one before. Each test gets a new browser context, so this comes naturally.
- I will set `trace: 'on-first-retry'` in my PR, so CI only records a trace when a test fails and is retried.

## Trace viewer
I use it at a basic level. I ran `npx playwright show-trace trace.zip` on a failed test. It helped with:
- The timeline of each action with DOM snapshots before and after each step. I can see right away that an element was missing or covered, without guessing.
- The Network and Console tabs in the same place, so I can tell an API 500 from a wrong locator.
- Looking at a failure from CI without reproducing it on my machine.

Not used yet: analysing the trace of a truly complex flaky test. I only looked at simple failures.

## Something I can use in my Playwright tickets
The three practices above (user-facing locators, web-first assertions, independent tests) plus `trace: 'on-first-retry'`.
