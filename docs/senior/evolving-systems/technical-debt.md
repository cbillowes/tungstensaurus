---
sidebar_position: 5
description: How to decide which technical debt to pay off, which to leave alone and how to explain it to people who don't write code.
---

# Technical debt

"We need time for tech debt" is a hard sentence to say yes to. Which debt, and what do we get for it?

## The situation

Your team keeps a list of 85 technical debt items. You've been offered 20% of the next quarter to work through it. Your product manager would like to know what the company will get in return, and "cleaner code" didn't go down well last time.

## Your options

| Option | Good when | What it costs you |
| --- | --- | --- |
| Leave it | The code works and nobody needs to change it | Nothing, until that changes |
| Fix it as you pass | It's small and in the way of today's work | Slightly bigger tasks |
| Plan it as a project | It blocks something on the roadmap, or it's a real risk | Time taken from features, visibly |
| Remove the feature | Hardly anyone uses it | A conversation with the people who do |

## How to choose

Debt has interest. **Pay off what's costing you, not what's ugliest.**

A horrible module that nobody has touched for three years costs you nothing. A slightly awkward one that you change every week costs you every week. To find the second kind, look for:

- Files that change often **and** cause bugs
- Work that always takes longer than estimated in the same area
- Steps people do by hand on every release
- Things only one person knows how to do

This lists the files that changed most in the past year:

```bash
git log --since="1 year ago" --name-only --format= | sort | uniq -c | sort -rn | head -20
```

Expect a few lock files. Ignore those and ask your team which of the others hurt.

Risk counts as well. An unsupported dependency can cost nothing for years and then a great deal in one weekend.

### Explaining it

Talk about what it does to the things people already care about.

| Instead of | Try |
| --- | --- |
| "The checkout code is a mess." | "Each checkout change takes about three days longer than it should. We have six planned this quarter." |
| "We need to upgrade the framework." | "Security fixes stop in June. After that, a known hole would stay open." |
| "We need a refactoring sprint." | "Two weeks on this first means the subscriptions work takes four weeks instead of eight." |

Use your own real numbers, even rough ones, and say how rough they are. Afterwards, check whether it helped. If it did, next time is easier. If it didn't, you've learned something about how you choose.

As for the 85 items, delete most of them. If something matters, it will come back.

## What goes wrong

- **Calling everything debt.** Code you'd have written differently isn't debt. Neither is a bug.
- **The clean-up sprint.** A burst of tidying with no goal feels great and is hard to repeat, because nobody can say what changed.
- **Asking permission for ordinary quality.** Tests and small tidy-ups are part of doing the work. You don't need a separate ticket to do your job well.
- **Borrowing without saying so.** Taking a shortcut to hit a date is fine. Write down what you skipped and what would make you go back.

## Questions to ask

- What does this cost us each month, and how do we know?
- What on the roadmap gets faster or safer if we fix it?
- What happens if we never fix it?
- How will we tell that it worked?

## Try it this week

Run the command above and compare the result with your debt list. Pick one item that appears in both and write a single sentence on what it costs. That's your pitch.

## Read more

- [Technical Debt Quadrant](https://martinfowler.com/bliki/TechnicalDebtQuadrant.html) by Martin Fowler, on deliberate and accidental debt
- [Is High Quality Software Worth the Cost?](https://martinfowler.com/articles/is-quality-worth-cost.html) also by Martin Fowler
- [Working with legacy code](legacy-code.md), for doing the work once you've picked it
