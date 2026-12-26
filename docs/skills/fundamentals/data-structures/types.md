---
title: The main types
sidebar_position: 2
description: Arrays, maps, stacks, queues, trees, heaps, graphs and a few clever extras, with where you'll really meet them.
cover: /img/fundamentals/types.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { takeOut } from '@site/src/components/Fundamentals/structures';

# The main types

There are hundreds of data structures. You'll use about four of them every week, recognise another six, and look up the rest.

![A camel carrying a basket, a crate, a suitcase, a teapot, a jar and several tins](/img/fundamentals/types.webp)

## The ones you use every day

### Arrays

Items in a row, next to each other in memory. Getting the hundredth is as quick as getting the first. Putting something in the middle means that everybody after it has to shuffle along.

In most languages, the everyday list (`Array` in JavaScript, `list` in Python, `ArrayList` in Java) is a **dynamic array**. When it's full, it moves to a bigger space. That's slow once in a while, and fast on average.

### Hash maps and sets

A **map** goes from a key to a value. A **set** only keeps the keys. Both find things almost instantly, however many there are, thanks to [hashing](../algorithms/hashing.md).

```js
const byId = new Map(customers.map((customer) => [customer.id, customer]));
const name = byId.get(order.customerId)?.name;

const alreadySent = new Set(sentEmails);
const toSend = emails.filter((email) => !alreadySent.has(email));
```

## The ones that decide who's next

- **Stack:** last in, first out. Undo, the back button and the list of functions in an error message.
- **Queue:** first in, first out. Background jobs, messages and printers, when they feel like it.
- **Priority queue:** the most important first. Schedulers, hospital waiting rooms and [finding the quickest route](../algorithms/graphs.md). It's usually built with a **heap**.

<Demo {...takeOut} />

:::tip
In JavaScript, `array.shift()` takes the first item, and may move all of the others. That's fine for a short queue. For a long one, use a proper queue.
:::

## The ones with branches

### Trees

One item at the top, with others underneath, and no way to go round in circles. Folders, web pages and organisation charts are all trees, and so is your code once it's been parsed.

**Search trees** keep things in order, so you can find one item or a whole range quickly. Databases use a wide, flat kind called a **B-tree** for their indexes. There's more on the [trees](../algorithms/tree.md) page.

### Heaps

A tree with a single promise: the smallest (or the largest) is on top. It doesn't sort the rest, which is why it's quick.

### Graphs

Things with connections between them, in any shape: friends, roads, packages that depend on each other. A tree is a graph that behaves itself. There's more on the [graphs](../algorithms/graphs.md) page.

## The one everybody learns and hardly anybody uses

In a **linked list**, each item knows where the next one is. Adding or removing is cheap *once you've found the place*, and finding the place is slow. You'll meet them inside other things, such as caches, and in interviews, where they have a steady job.

## The clever extras

You don't need to build these. It's enough to know that they exist on the day you need one.

| Structure | What it's good at | Where you'll meet it |
| --- | --- | --- |
| **Trie** | Everything that starts with these letters | Autocomplete, routing |
| **Bloom filter** | "Definitely not" or "probably", in very little memory | Databases, before they bother to read the disk |
| **HyperLogLog** | Roughly how many different ones there are | Counting unique visitors, in Redis for example |
| **LSM tree** | Writing a lot, quickly | Cassandra, RocksDB |
| **Vector index** | The things that are *most like* this one | AI search, recommendations |
| **Segment tree, Fenwick tree** | Totals over a range that keeps changing | Coding competitions, mostly |
| **CRDT** | Merging changes that people made at the same time | Editors where several people type at once |

**Vector indexes** are the ones to read up on now. AI models turn text and pictures into long lists of numbers, so that similar things end up close together. Finding the closest among millions would take too long, so the index gives you *very good* matches instead of perfect ones.

## Watch out for

- **Looking for a value in a list, inside a loop.** Use a map or a set.
- **Relying on an order nobody promised.** JavaScript's `Map` remembers the order in which things were added. Go's map deliberately doesn't.
- **Keys that change.** Change an object after using it as a key in Java or C#, and you may never find it again.
- **Caches without a limit.** A map that only grows is a memory leak with good intentions.

## Try it

Find out what your language calls each of these: array, map, set, queue, priority queue. One of them is probably missing, or hiding in a package. Better to find out today than halfway through an interview.

## Read more

- [VisuAlgo](https://visualgo.net/), which animates nearly all of them
- [Redis data types](https://redis.io/docs/latest/develop/data-types/), a good tour of structures that earn their living
