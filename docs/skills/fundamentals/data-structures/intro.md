---
sidebar_position: 1
description: How to pick a place to keep your data by asking what you'll want from it. Start here.
cover: /img/fundamentals/data-structures.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import Scenarios from '@site/src/components/Scenarios';
import { chooser } from '@site/src/components/Fundamentals/structures';

# Introduction

A data structure is a way to keep things so that some questions are easy to answer. The catch is that other questions get harder.

![A shopkeeper taking a key out of one of many small drawers in a tall cabinet](/img/fundamentals/data-structures.webp)

A cabinet with labelled drawers is wonderful when somebody asks for a key. It's less wonderful when they ask for everything that's red. You can't build one that's good at everything, so choose the question first and the furniture second.

## Find the right one

<Demo {...chooser} />

If two of these matter to you, it's fine to keep two structures. That's what a database does when you add an index. You pay for it in memory, and each time something changes.

## What it costs

| | Get by position | Find a value | Add | Remove |
| --- | --- | --- | --- | --- |
| **Array** | O(1) | O(n), or O(log n) if it's sorted | O(1) at the end, O(n) elsewhere | O(n), or O(1) at the end |
| **Linked list** | O(n) | O(n) | O(1) once you're there | O(1) once you're there |
| **Hash map or set** | Doesn't apply | O(1) on average, by key | O(1) on average | O(1) on average |
| **Balanced tree** | O(n), unless it keeps counts | O(log n) | O(log n) | O(log n) |
| **Heap** | Only the first: O(1) | O(n) | O(log n) | O(log n) for the first |

If O(n) looks like a sneeze, read about [growth](../algorithms/introduction.md#how-it-grows) first and come back.

Two things that this table doesn't tell you:

- **Small lists are always fast.** With twenty items, a plain array usually beats the clever option.
- **Memory likes neighbours.** Computers read memory in blocks, so walking along an array is much faster than hopping through a linked list, even though both are O(n).

## Make it hard to get wrong

Speed is half of the job. A good structure also makes mistakes difficult:

- A **set** can't contain the same thing twice, so nobody has to remember to check.
- A **map from id to customer** makes it obvious that there's one customer per id.
- A **single status**, such as `'paid'`, beats three booleans that can disagree with each other.

People will read your data structures far more often than your loops. If the structure is right, the code around it is usually dull, which is a compliment.

## What would you do?

<Scenarios
  done="Ask what you need from the data, how much there is, and how often it changes. The structure usually follows."
  items={[
    {
      question: 'For each of 50,000 orders, the code searches a list of 20,000 customers. It takes minutes.',
      options: [
        { answer: 'Run it on a bigger server.', reply: 'That’s up to a billion comparisons. A server that’s twice as fast still has half a billion to go, and now it’s expensive.' },
        { answer: 'Turn the customers into a map by id first.', senior: true, reply: 'One pass to build the map, then one quick look for each order. If you only ever learn one trick from these pages, make it this one.' },
        { answer: 'Sort the orders.', reply: 'Tidy! You’re still searching through the customers 50,000 times.' },
      ],
    },
    {
      question: 'AI suggests a red-black tree for the settings page. There are 12 settings.',
      options: [
        { answer: 'Use it. It’s O(log n).', reply: 'So you’d need about 4 looks instead of 12. Nobody will ever notice, except the person who has to maintain a red-black tree.' },
        { answer: 'Use an array or a map, and move on.', senior: true, reply: 'Big O is about what happens when things get big. This won’t. Pick what’s easiest to read.' },
        { answer: 'Benchmark both.', reply: 'You’d be measuring noise. Save it for the code that’s actually slow.' },
      ],
    },
    {
      question: 'A "recently viewed" list has to show the last 10 products, without repeats.',
      options: [
        { answer: 'A list. Remove the product if it’s there, then add it to the front.', senior: true, reply: 'It’s ten items. Everything is fast with ten items, and the code reads like the requirement.' },
        { answer: 'A hash map and a linked list, combined.', reply: 'That’s how a cache with a million items does it, and it’s a favourite in interviews. Here you’d be bringing a crane to hang a picture.' },
        { answer: 'A set.', reply: 'It takes care of the repeats. But many languages don’t promise an order, and "recent" is all about order.' },
      ],
    },
  ]}
/>

## With AI

AI knows every structure on this page and will write any of them in seconds. What it can't see is your data. Unless you say so, it doesn't know that there are eleven countries and eleven million orders.

So put the numbers in the question: how many, how often they change, and what you'll look up. When you review the answer, look for a search inside a loop (`includes`, `find` or `indexOf` inside a `for`). It's the most common slow code there is, whoever wrote it.

## Try it

Pick one array in your own code. Does anything search through it by id? If so, would a map make the code shorter as well as faster?

Next, meet [the main types](types.md).
