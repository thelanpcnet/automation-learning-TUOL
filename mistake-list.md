# Mistake list (Goal 1)

Link PRs/tickets by key only. Describe mistakes in your own words, no project code.

## A. Mistakes reviewers pointed out (from my last 5 PRs)

| # | PR (Bitbucket key) | Mistake in my own words | Category | Date first seen | Repeated later? |
| --- | --- | --- | --- | --- | --- |
| 1 | domtrac5-32041, PR 5017 | Gave a new screen page a "new framework" suffix although the old page was only used by tests that CI ignores. The old page should have been removed and the new one given the plain name. | Naming | 2026-11-19 | No (in these 5 PRs) |
| 2 | domtrac5-32041, PR 5017 | Added a new file but did not update the framework docs that list the files of that folder. | Docs sync | 2026-11-19 | No (in these 5 PRs) |
| 3 | domtrac5-32041, PR 5017 | Built a wrapper for a custom element as a plain class instead of a top-level component exported from the folder index, which the team review rule asks for. | Framework conventions | 2026-11-19 | No (in these 5 PRs) |
| 4 | domtrac5-33572, PR 5030 | Used the wrong annotation type for a test that is red because of a product bug. The team convention is the Bug type, inline in the test declaration. | Test conventions | 2026-11-19 | No (in these 5 PRs) |
| 5 | domtrac5-33610, PR 5080 | Found a debounce race in the toolbar search but fixed only one test, and was about to add waits to a shared helper. The reviewer decided one check is enough and the shared helper stays unchanged. | Scope / shared code | 2026-11-25 | No (in these 5 PRs) |

Notes:
- Dates are the PR dates; the comment dates can differ by a few days.
- domtrac5-32024 and domtrac5-33534 have no reviewer comments yet, so they add no rows.
- Cherry-picks of the same change to the 26.0 branch are not counted separately.

## B. Easy-to-catch list (I define it; check before opening every PR)

- [ ] Lint / format pass
- [ ] No leftover debug code (console.log, test.only, waitForTimeout)
- [ ] Web-first assertions, no hard waits
- [ ] Naming follows framework convention
- [ ] Every item in section A re-checked
- [ ] Before writing a new class or selector, search the framework for an existing one
- [ ] A "new framework" suffix is used only if the old page is still used by tests that actually run (check with `git grep`)
- [ ] A wrapper for a custom element follows the team review rule (top-level component, exported from the folder index)
- [ ] Every new or renamed file is reflected in the docs, checked with a search, not by eye
- [ ] A test marked for a known product bug copies the convention of an existing example
- [ ] A step with the same expected result as the previous one, or with a debounce: wait for a changed state first
- [ ] Each assertion proves the whole expected result (count, full text); a new check was seen failing once
- [ ] A root cause is confirmed with a one-factor experiment before I explain it in the PR
- [ ] After edits only compile, lint and format; run the feature spec before pushing
- [ ] Working tree contains only the files of this PR
- [ ] Reply "Done" to a review comment only after the push has succeeded
