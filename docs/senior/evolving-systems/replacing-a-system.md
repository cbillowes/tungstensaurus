---
sidebar_position: 2
description: How to replace an old system without a risky big-bang rewrite, using the strangler fig pattern, and how to make sure you finish.
---

# Replacing a system

The old system has to go. It also has to keep working until the very last day.

## The situation

Your order system runs on a framework that no longer gets security updates. It handles every sale the company makes. The team wants to start fresh, reckons it'll take six months and asks to pause new features until it's done.

## Your options

| Option | Good when | What it costs you |
| --- | --- | --- |
| Upgrade it in place | There's a path from here to a supported version | Slow, unglamorous work |
| Replace it piece by piece | It has to stay up, and you can send some requests elsewhere | Running two systems for a while, and keeping their data in step |
| Rewrite and switch over once | It's small, well understood and can be down for a bit | All the risk arrives on one day |
| Retire it | Fewer people need it than you think | Some persuading |

## How to choose

Rule out the upgrade and the retirement first. They're less exciting and often much cheaper.

If it does need replacing, go piece by piece unless the system is small enough to rewrite in a few weeks. This approach is called the **strangler fig**, after the plant that grows around a tree until it no longer needs the tree.

1. **Put something in front.** Send all traffic through a proxy or facade that passes everything to the old system. Nothing changes yet, and that's what you want to prove.
2. **Move one thin slice.** Pick something real but low risk, such as viewing past orders. Getting it to production tests your deployment, sign-in, monitoring and data access.
3. **Compare before you trust.** Send the same reads to both systems, return the old answer and log the differences. Be careful with anything that writes: you don't want to charge people twice.
4. **Shift traffic gradually.** Try 1%, then 10%, then everyone, with a switch to go back.
5. **Delete the old slice.** It isn't finished until the old code is gone. Then pick the next one.

Go for the risky, valuable parts early, straight after the first slice. If the new design can't handle them, you want to know in month two.

### Who owns the data?

This is the hardest part. For each piece of data, have **one system in charge** at any time and let the other follow. Letting both systems write the same record leads to conflicts you'll be untangling for months.

## What goes wrong

- **Stopping at 80%.** The easy parts move, priorities change and now you have two systems forever. Agree on the finish line, and on what gets switched off, before you start.
- **Freezing features.** The business won't wait six months, and it shouldn't have to. Plan for both.
- **Copying everything.** Some of those screens haven't been opened in years. Check the logs before you rebuild them.
- **Improving as you go.** Changing the behaviour and the platform together makes it impossible to tell which one caused a difference.

## Questions to ask

- What will be better for customers or the business when we're done? "Modern" isn't an answer.
- If we're told to stop halfway, are we better or worse off than today?
- How do we go back if a slice misbehaves, including the data written since?
- What can we simply switch off?

## Try it this week

Take a system people want to replace and list everything it does. Mark each item as move, change or drop, and check real usage before you decide. The "drop" column tends to be a pleasant surprise.

## Read more

- [Strangler Fig](https://martinfowler.com/bliki/StranglerFigApplication.html) by Martin Fowler
- [Branch by Abstraction](https://martinfowler.com/bliki/BranchByAbstraction.html), the same idea inside one codebase
- [Things You Should Never Do, Part I](https://www.joelonsoftware.com/2000/04/06/things-you-should-never-do-part-i/) by Joel Spolsky, the classic case against rewrites
