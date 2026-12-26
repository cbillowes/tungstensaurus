---
sidebar_position: 1
description: What system design is, the parts most systems share, and what happens when you break one. Start here.
cover: /img/system-design/introduction.webp
---

import BreakIt from '@site/src/components/SystemDesign/BreakIt';
import { Check, Checklist } from '@site/src/components/SelfCheck';

# Introduction

System design is deciding which parts you need, how they talk to each other and what happens when one of them stops talking.

That's it. The rest is detail, and there's a career's worth of it.

![A model railway builder holding a tray with a small train going round four glowing stations](/img/system-design/introduction.webp)

You already do some of this. If you've ever asked "what if this runs twice?" or "does this need its own table?", you've designed a system. Seniors do it on purpose, before the code, with other people watching.

## Break something

Most web systems are built from the same few parts. The quickest way to learn what each one does is to take it away:

<BreakIt />

Notice that the parts aren't equally important. Losing the posters is a shame. Losing the database is a phone call. A good design puts the effort where the phone calls are.

## The parts

| Part | Why it's there | What it costs you |
| --- | --- | --- |
| **Load balancer** | Shares requests between copies of your application | One more thing that everyone depends on |
| **Application** | Does the thinking | Easy to copy, as long as it keeps nothing important in memory |
| **Database** | Remembers | The hardest part to copy, move or change |
| **Cache** | Remembers the popular things, faster | It can be out of date, and so can your customers |
| **Queue** | Holds work until somebody's free | The work happens later, and sometimes twice |
| **Object storage** | Keeps files | Cheap to fill, and nobody ever empties it |
| **Other people's services** | Payments, email, maps, AI models | Their bad day is now your bad day |

Start with an application and a database. Add each of the others when you can name the problem it solves.

## Know what you're designing for

Two systems can have the same features and need completely different designs. These questions tell them apart:

- **How many?** People, requests and records, at the busiest moment.
- **How fast?** "Fast" isn't a number. "Most searches finish within 300 milliseconds" is.
- **How wrong can it be?** A like count can be a minute old. A bank balance can't.
- **How often can it be down?** And who gets woken up?
- **Who could misuse it?** Including people who are logged in and look very friendly.
- **How much can it cost?** To build, to run and to understand on a Monday morning.

You won't get everything. Every answer makes something else harder, which is why there are no right designs, only ones that suit the problem. Learn how to [compare options and write down why you chose one](../../senior/architecture/making-trade-offs.md).

## Where to go next

Read these in order, or jump to whatever is on fire:

| When you're wondering | Read |
| --- | --- |
| What does a senior need to know? | [Expectations](expectations.md) |
| What shape should this be? | [Architecture](fundamentals/architecture.md) |
| Where should it run? | [Computing](fundamentals/computing.md) |
| Which server gets this request? | [Load balancing](fundamentals/load-balancing.md) |
| What happens when it breaks? | [Reliability](fundamentals/reliability.md) |
| What happens when it's popular? | [Scaling](fundamentals/scaling.md) |

Prefer to learn by doing? [Design a system](../../quest/design-systems.md) works through one example, from a vague request to a design that survives a bad day.

## Designing with AI

AI will draw you an architecture in ten seconds. It's usually sensible, often too big and always confident.

- **Give it your numbers.** Without them, you get a design for a company with a thousand engineers.
- **Ask for three options** and what's bad about each. One option is a sales pitch.
- **Ask it to attack your design.** It's a tireless reviewer, and it won't hurt your feelings unless you ask.
- **Delete what you can't explain.** You're the one who'll be asked about it.

It doesn't know that your team is four people, that the finance system goes down every Sunday or that nobody wants to touch the billing code. That context is your half of the job.

## Before you call it finished

Take a design you're working on, or the system you work on now:

<Checklist counted="covered" done="Now let somebody else pick it apart.">

- <Check id="sd-intro-minute">I can explain it in a minute, without saying "basically"</Check>
- <Check id="sd-intro-numbers">I know the busiest moment, in numbers</Check>
- <Check id="sd-intro-reason">Every box has a reason to be there</Check>
- <Check id="sd-intro-fails">I know what users see when each part fails</Check>
- <Check id="sd-intro-data">I know where the data lives and who may see it</Check>
- <Check id="sd-intro-release">I can release it in steps, and undo each one</Check>
- <Check id="sd-intro-watch">I'd know it was broken before a customer told me</Check>
- <Check id="sd-intro-why">The choices and the reasons are written down</Check>

</Checklist>

## Worth your time

- [Designing Data-Intensive Applications](https://dataintensive.net/) is the book most people recommend, and they're right. Read it slowly.
- [The System Design Primer](https://github.com/donnemartin/system-design-primer) covers a lot of ground, for free.
- [The C4 model](https://c4model.com/) helps you draw diagrams that other people can read.
