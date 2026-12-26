---
sidebar_position: 5
description: Several computers pretending to be one. Cut the network between two ticket offices, and choose between a wrong answer and no answer.
cover: /img/concepts/distributed-systems.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { lastTicket } from '@site/src/components/Concepts/everyday';

# Distributed systems

Several computers work together, and try to look like one.

![Three penguins with walkie-talkies: one talks, one listens and one can't hear a thing](/img/concepts/distributed-systems.webp)

## The idea

If you have an application and a database on another machine, congratulations: you run a distributed system. It wasn't a choice. It crept in.

On one computer, something either works or it doesn't. With two, there's a third possibility: **you don't know**. No answer could mean that the other one is down, or slow, or that it did the work and the reply got lost. From where you're standing, those look exactly the same.

## You have to choose

When the machines can't talk to each other, what should they do?

<Demo {...lastTicket} />

That's the **CAP theorem** in one seat. While the network's broken, you can be **consistent** (never wrong, sometimes closed) or **available** (always open, sometimes wrong). You don't choose once for the whole company. You choose for each feature: strict for seats, relaxed for likes.

**Eventual consistency** is the polite name for "it'll be right in a moment". It's often fine, if somebody has decided what people see in the meantime.

## Things that aren't true

People keep believing these, so they were [written down](https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing) in the 1990s:

- The network always works.
- It's instant, and there's plenty of it.
- Nobody else is listening.
- Nothing ever moves.

A bonus one: **every clock says the same time.** They don't, so "whoever was last wins" sometimes means "whoever's clock is fast wins".

## What helps

| Problem | What to do |
| --- | --- |
| No answer | A timeout, then a careful [retry](../../system-design/fundamentals/reliability.md#retry-with-manners) |
| The same message twice | [Idempotency](idempotency.md) |
| Messages in the wrong order | Number them, and ignore the old ones |
| Two things that must both happen | Save the change and the message together, and send it afterwards. It's called an **outbox** |
| Several machines have to agree | Something built for it, such as etcd or your database. Please don't write your own |
| "What on earth happened?" | One ID that travels with a request through every service |

## Watch out for

- **More computers than you need.** The best way to avoid all of this is to have fewer. One database can do a great deal.
- **A long chain of calls.** If each has to wait for the next, they're all [as slow as the slowest](../scalability/microservices.md).
- **Testing only the sunny day.** Break the connection on purpose and see what your users see.

## With AI

A model provider is one more computer that might not answer, and so is every tool an agent calls. An agent that's halfway through five steps when something fails has the same problem as any distributed system. Save where it was, and make each step safe to repeat.

## Try it

Draw your system and pick one arrow. What does the user see if that arrow fails *after* the work is done, but before the answer arrives?

For more, read *Designing Data-Intensive Applications* by Martin Kleppmann. It's long, and nobody regrets it.
