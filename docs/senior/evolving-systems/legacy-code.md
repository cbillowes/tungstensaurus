---
sidebar_position: 1
description: How to change legacy code safely when it has no tests and nobody remembers why it works the way it does.
---

# Working with legacy code

Somebody needs a change in the file everyone avoids. This time, it's your turn.

## The situation

The invoicing code is 3,000 lines long and ten years old. It has no tests, its author has left and it sends out correct invoices every month. You need to add a new tax rule by the end of the quarter. There's a line that subtracts one cent for customers in one country, with no comment.

## Your options

| Option | Good when | What it costs you |
| --- | --- | --- |
| Make the smallest change possible | It's urgent, or the code is about to be retired | The next change is just as hard |
| Pin down the behaviour, then change it | You'll be back here, and mistakes are expensive | A slower start |
| Wrap it and write the new part separately | The new rule can stand on its own | Two places to look |
| Rewrite it | The requirements are well known and the code really can't support them | Usually far more time than planned, and old bugs you get to meet again |

## How to choose

For code that handles money and will change again, pin the behaviour down first.

1. **Record what it does today.** Run a few hundred real, anonymised invoices through it and save the output. These *characterisation tests* don't say what's right. They tell you when something has changed.
2. **Find a seam.** Look for a place where you can separate the part you need from the rest, such as a function you can extract or a dependency you can pass in.
3. **Tidy first, then change.** Make the change easy without altering behaviour, and ship that. Then add the tax rule in a separate pull request. Reviewers can check each one properly, and you can roll back one without the other.
4. **Stop.** Improve what you needed to touch. The other 2,800 lines have waited ten years.

### About that one cent

Don't delete it yet. Check `git blame`, old tickets and the finance team. It could be a bug, or it could be a rounding rule that a tax office insists on. Once you find out, leave a comment or a test with the answer, so that nobody has to ask again.

If nobody knows, log each time the line is used and look at the real cases before you decide.

## What goes wrong

- **Fixing bugs while you refactor.** Someone may rely on the odd behaviour. Keep it, note it and raise it separately.
- **The refactor that never lands.** A branch that lives for six weeks is a rewrite in disguise. Merge small pieces.
- **Testing everything first.** You don't need full coverage. You need cover around the part you're changing.
- **Blaming the author.** They had a deadline and half the facts. So do you.

## Questions to ask

- How would we find out if this broke, and how long would it take?
- Who depends on what it does now, including the strange parts?
- Will we be back here this year? If not, how little can we do?

## Try it this week

Pick a function that makes people nervous. Write three tests that capture what it does now, whether or not you think it's right. Notice what you had to untangle to call it at all: that's your first seam.

## Read more

- *Working Effectively with Legacy Code* by Michael Feathers, the source of seams and characterisation tests
- [Understand Legacy Code](https://understandlegacycode.com/) by Nicolas Carlo, full of practical techniques
- [Replacing a system](replacing-a-system.md), for when improving it isn't enough
