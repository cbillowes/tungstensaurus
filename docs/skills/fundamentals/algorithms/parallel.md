---
title: Parallel
sidebar_position: 14
description: Share the work between many workers. Hire a thousand of them and find out why it still isn't a thousand times faster.
cover: /img/fundamentals/parallel.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { speedUp } from '@site/src/components/Fundamentals/algorithms';

# Parallel algorithms

Split the work, do the parts at the same time, and put the results together.

![Four ants in hard hats carrying an enormous slice of watermelon together](/img/fundamentals/parallel.webp)

## The idea

If four people each count a quarter of the votes, you're finished about four times as soon. If four people each write a quarter of a sentence, you aren't.

It all depends on how much of the work can be done **without waiting for the rest**. The part that can't be shared sets the limit:

<Demo {...speedUp} />

So before you add workers, make the part that can't be shared smaller. It's less exciting than a thousand machines, and quite a lot cheaper.

## Common shapes

| Shape | How it works | For example |
| --- | --- | --- |
| **Map** | Do the same thing to every item, separately | Resizing photos |
| **Reduce** | Combine results in pairs, then combine those | Adding up a billion numbers |
| **Divide and conquer** | [Cut, solve, merge](divide-and-conquer.md) | Sorting |
| **Pipeline** | Each worker does one step and passes it on | Processing video |
| **Lots of tiny workers** | Thousands of simple sums at once, on a graphics card | Games, and training AI models |

## Example

```js
const votes = ['tea', 'coffee', 'tea', 'tea', 'coffee', 'tea'];

const count = (part) => part.filter((vote) => vote === 'tea').length;

// Each part could go to its own worker, because none of them needs the others
const parts = [votes.slice(0, 3), votes.slice(3)];
const total = parts.map(count).reduce((a, b) => a + b, 0);

console.log(total); // 4
```

It works because adding gives the same answer whichever part finishes first. If the order matters, you'll need to put the results back in order at the end. In JavaScript, use worker threads to really run these at the same time. `Promise.all` only helps with waiting.

## Parallel or concurrent?

**Parallel** means running at the same instant, to finish calculations sooner. **Concurrent** means dealing with many things that overlap, most of which are waiting. The trouble you can get into is much the same, and there's a bank to rob on the [concurrent programming](../../paradigms/concurrent.md) page.

## Watch out for

- **Sharing something that changes.** Give each worker its own copy and combine the results at the end.
- **The slowest worker.** You're finished when the *last* one is. Many small pieces are easier to spread evenly than a few big ones.
- **The cost of handing out work.** Starting workers and copying data takes time. For a small job, one worker wins.
- **Everybody at the same database.** You can add a hundred workers in a minute. The database will notice.
- **Sums that change slightly.** Decimals [get rounded](numerical.md), so adding them in another order can give a slightly different total.

## With AI

AI models exist in their current form because most of the work inside them can be shared across thousands of small processors.

The limit in the demo applies to your team as well. Five agents can write five features at the same time, and one person still has to review them. If the review takes longest, more agents only make the pile higher. Smaller changes, good tests and clear boundaries speed up the part that can't be shared.

## Try it

Find a slow job, such as your build or your tests. Which parts wait for each other because they have to, and which only because nobody ever asked?
