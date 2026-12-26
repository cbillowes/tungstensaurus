---
title: Architectures that scale
sidebar_position: 1
description: The shapes that keep standing when more people move in. Send a burst of orders at a system, with and without a queue.
cover: /img/concepts/architectures.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { queue } from '@site/src/components/Concepts/scale';

# Architectures that scale

A few shapes that let you add more without starting again.

![A cheerful snail whose shell has grown into a crooked tower of little houses](/img/concepts/architectures.webp)

## The idea

No architecture is fast by itself. The ones that grow well have something in common: **their parts don't wait for each other more than they need to**, and you can add another copy of the busy part without touching the rest.

The most useful trick is to separate "we've got your order" from "your order is done":

<Demo {...queue} />

## The usual shapes

| Shape | How it helps | What it costs |
| --- | --- | --- |
| **Stateless copies** | Any copy can answer anyone, so adding one is easy | Sessions and files have to live somewhere else |
| **Queue and workers** | Bursts wait in line instead of failing | People have to be told "we're on it" |
| **Events** | One thing happens, and many can react without knowing each other | It's harder to follow [who did what](../../paradigms/event-driven.md) |
| **Read copies** | Reading doesn't get in the way of writing | The copies run a little behind |
| **Separate models for reading and writing** (CQRS) | Each can have the shape it needs | Two models to keep in step, so use it for the one part that needs it |
| **Cells** | Several complete, smaller systems, each with some of the customers. When one breaks, the rest carry on | More to run, and someone has to decide who lives where |

You don't collect these. Pick the one that solves today's problem.

## Example

```js
// The customer waits for all of it, and any of it can fail
await charge(order);
await sendEmail(order);
await tellWarehouse(order);

// The customer waits for the part they care about
await charge(order);
await queue.send({ type: 'order-paid', id: order.id });
```

## Watch out for

- **A queue nobody watches.** Alert on how old the oldest message is, not on how many there are.
- **The message that always fails.** After a few tries, put it aside, or it'll block the others all night. That's a dead letter queue, and somebody has to read it.
- **One database behind it all.** Fifty stateless copies can still queue politely for the same table.
- **Building for a crowd that isn't coming.** Do [the sums](../../system-design/fundamentals/scaling.md#do-the-sums) first.

## With AI

Ask for a scalable architecture and you'll get all six, with a diagram. For every box, ask what breaks without it, and at what number. Keep the boxes that have an answer.

Queues are a good fit for AI features. Model calls are slow and limited, and sometimes they fail, so let the work wait in line and show people the result when it's ready.

## Try it

Look at the slowest button in your product. Which part does the user need *now*, and which part could happen while they're making tea?

To choose between one application and many, read [architecture](../../system-design/fundamentals/architecture.md).
