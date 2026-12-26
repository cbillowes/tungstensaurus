---
sidebar_position: 8
description: Take the best thing you can see right now and never look back. Try it on some coins and find out when it goes wrong.
cover: /img/fundamentals/greedy.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { change } from '@site/src/components/Fundamentals/algorithms';

# Greedy

Take the best thing you can see right now. Repeat. Never look back.

![A small teal dragon hugging a pile of gold coins and looking suspicious](/img/fundamentals/greedy.webp)

## The idea

A greedy algorithm makes the choice that looks best at each step, and never changes its mind. It's fast and short, and you can explain it to anyone.

Sometimes it gives you the best possible answer. Sometimes it only gives you a good one. The skill is in knowing which of the two you've got.

<Demo {...change} />

## Example

You have one meeting room and too many meetings. How do you fit in as many as possible? Always take the one that **ends first**:

```js
const meetings = [
  { name: 'Planning', start: 9, end: 12 },
  { name: 'Stand-up', start: 9, end: 10 },
  { name: 'Review', start: 10, end: 11 },
  { name: 'Cake', start: 11, end: 12 },
];

const chosen = [];
let freeFrom = 0;
for (const meeting of meetings.toSorted((a, b) => a.end - b.end)) {
  if (meeting.start < freeFrom) continue;
  chosen.push(meeting.name);
  freeFrom = meeting.end;
}

console.log(chosen); // [ 'Stand-up', 'Review', 'Cake' ]
```

This one is always right. Ending early leaves the most room for everybody else, so you can never regret it. "Take the shortest one" and "take the one that starts first" sound just as sensible, and both can be wrong.

## Where you'll meet it

- **Compression.** Huffman coding gives the most common letters the shortest codes. It's part of ZIP, PNG and JPEG.
- **Maps.** [Dijkstra](graphs.md) always goes to the nearest place that's still waiting.
- **Networks.** Connecting everything with as little cable as possible.
- **Packing.** Putting containers on servers. Greedy isn't perfect there, but it's quick and good enough.

## Watch out for

- **It works on your example.** Greedy is often right by accident. Try to break it: compare it with a slow version that tries everything, on hundreds of small random inputs.
- **No way back.** If an early choice can ruin a later one, look at [dynamic programming](dynamic-programming.md).
- **"Good enough" that nobody agreed to.** A nearly perfect delivery route is fine. Nearly correct pay slips aren't.

## With AI

Language models are a little greedy themselves. They write one piece at a time, and each piece has to follow from what's already there. An early wrong turn can lead to a very fluent wrong answer. That's why it helps to ask for a plan first, and to start a fresh conversation when one has gone off the rails.

If AI gives you a greedy solution, ask: "Can you find an input where this isn't the best answer?" It's often better at breaking code than at doubting it.

## Try it

Think about how you choose your next task. Is it the quickest, the loudest or the most valuable? That's a greedy algorithm, and you may want to change what it's greedy for.
