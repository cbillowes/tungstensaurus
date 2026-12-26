---
sidebar_position: 4
description: How to tell when a design pattern or abstraction helps, when it only adds complexity and how to remove one that isn't earning its place.
---

# When not to use a pattern

Learning [design patterns](../../skills/system-design/design-patterns/introduction.md) teaches you to see them everywhere. The next lesson is leaving most of them out.

## The situation

You're reviewing a pull request that adds PayPal next to the existing card payments. It comes with a `PaymentStrategy` interface, a factory, an abstract base class and a registry "so we can add more providers later". It's tidy, it's tested and it's 600 lines. There are no plans for a third provider.

## Your options

| Option | Good when | What it costs you |
| --- | --- | --- |
| Plain code, such as an `if` | There are one or two cases and they rarely change | Some rework if more cases do turn up |
| A small abstraction | The cases exist today and share a real shape | One more step for the reader |
| The full pattern | Cases keep arriving, or other people add them without touching your code | A structure everyone has to learn before changing anything |

## How to choose

A pattern moves complexity around so that **one kind of change** becomes easy. So ask which change you expect, and what your evidence is.

- **It has happened before:** good evidence.
- **It's on the roadmap with a date:** decent evidence.
- **"We might need it":** a guess, and you're paying for it today.

Here, two providers already exist, so one interface with two implementations is reasonable. The factory, base class and registry are there for a third provider nobody has asked for. When it arrives you'll know more, and adding them then won't cost much more than it does now.

**Prefer duplication to the wrong abstraction.** Two similar pieces of code are easy to merge later. A shared one full of flags for special cases is hard to pull apart. Waiting for a third example is a good rule of thumb, not a law.

**The exception is anything that's hard to change later.** Public APIs, stored data and events that other teams read deserve more thought up front.

### Saying so in a review

"This is over-engineered" helps nobody. Try: "I like the interface. Could we leave out the registry until there's a third provider? I had to open four files to follow one payment."

It describes the cost to the reader, keeps what works and suggests a next step.

## What goes wrong

- **An interface with one implementation, forever.** Sometimes useful at the edge of a system or for testing. Everywhere else it's a detour.
- **The configurable everything.** Enough options and you've invented a programming language, without the debugger.
- **Copying the big companies.** Their solution fits their number of teams and users. You have different problems, which is good news.
- **Swinging too far the other way.** "Keep it simple" is no excuse for a 2,000-line function. Simple means easy to follow, not free of structure.

## Questions to ask

- Which change does this make easier, and when did we last make that change?
- What does someone new have to understand before fixing a bug here?
- If we leave it out and turn out to be wrong, how much work is it to add?

## Try it this week

Find an abstraction in your codebase with only one user. Try inlining it on a branch. If the code gets clearer, open the pull request. If it doesn't, you've found out what it was for.

## Read more

- [The Wrong Abstraction](https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction) by Sandi Metz
- [Yagni](https://martinfowler.com/bliki/Yagni.html) by Martin Fowler, on the cost of building for a future that may not come
- *A Philosophy of Software Design* by John Ousterhout
