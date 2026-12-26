---
sidebar_position: 1
description: What an algorithm is, how to tell whether it'll survive a million rows, and how much of this you need when AI can write it.
cover: /img/fundamentals/algorithms.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import Scenarios from '@site/src/components/Scenarios';
import { growth } from '@site/src/components/Fundamentals/algorithms';

# Introduction

An algorithm is a list of steps that gets you from a question to an answer.

![An elderly woman holding up an orange paper crane, with a square of paper ready for the next one](/img/fundamentals/algorithms.webp)

Folding a paper crane is an algorithm. Follow the steps and you get a crane. Follow them in another order and you get litter.

You'll rarely write the famous ones yourself, because your language has done it already, and with fewer bugs. What you need is to recognise the shape of a problem, and to notice when a piece of code won't survive success.

## How it grows

**Big O notation** says how the work grows when there's more to do. It ignores the details and asks one question: *if I double the data, what happens?*

| Name | Double the data and… | For example |
| --- | --- | --- |
| **O(1)**, constant | Nothing changes | Look something up in a hash map |
| **O(log n)**, logarithmic | One more step | [Binary search](searching.md), a database index |
| **O(n)**, linear | Twice the work | Read a list once |
| **O(n log n)** | A little over twice | [A good sort](sorting.md) |
| **O(n²)**, quadratic | Four times the work | A loop inside a loop |
| **O(2ⁿ)**, exponential | The work is squared. Go home. | Try every combination |

<Demo {...growth} />

It works for **memory** too. Many algorithms swap one for the other: remember more, and calculate less.

## Read it in code

```js
// O(n × m): searches all the customers again for every order
orders.map((order) => customers.find(({ id }) => id === order.customerId));

// O(n + m): builds the map once, then looks things up
const byId = new Map(customers.map((customer) => [customer.id, customer]));
orders.map((order) => byId.get(order.customerId));
```

Count the loops inside loops, including the ones that are hiding in `find`, `includes`, `indexOf` and the spread operator (`...`). A query inside a loop counts too, and it's worse, because each round is a trip across the network.

## What kind of problem is it?

| It sounds like | Look at |
| --- | --- |
| "Find it" | [Searching](searching.md), [hashing](hashing.md) |
| "Put them in order", "the top ten" | [Sorting](sorting.md) |
| "It's inside something that's inside something" | [Trees](tree.md) |
| "How do I get from here to there?", "what has to come first?" | [Graphs](graphs.md) |
| "It's too big" | [Divide and conquer](divide-and-conquer.md), [parallel](parallel.md) |
| "The best combination" | [Greedy](greedy.md), then [dynamic programming](dynamic-programming.md) |
| "Does this text look like that text?" | [Strings](string.md) |
| "Yes or no, millions of times" | [Bit manipulation](bit-manipulation.md) |
| "Why is it a cent short?" | [Numerical](numerical.md) |
| "Roughly right is fine" | [Randomized](randomized.md) |

## What would you do?

<Scenarios
  done="Measure first, fix the biggest thing, and stop when it’s fast enough. Fast enough is a real place."
  items={[
    {
      question: 'A page is slow. Your teammate has already started rewriting the sort function.',
      options: [
        { answer: 'Help them. Two heads are better than one.', reply: 'You now have two people improving something that might take three milliseconds.' },
        { answer: 'Ask what the profiler says.', senior: true, reply: 'It’s nearly always somewhere else, and it’s often a query in a loop. Measuring takes ten minutes, and guessing takes a sprint.' },
        { answer: 'Add a cache.', reply: 'Now it’s slow the first time and wrong the second time. Find out what’s slow first.' },
      ],
    },
    {
      question: 'Your code compares every product with every other product. There are 200 products.',
      options: [
        { answer: 'Fix it immediately. O(n²) is a sin.', reply: '40,000 comparisons take less than a millisecond. The clever version would take you all afternoon.' },
        { answer: 'Check how many there could be, and leave a comment.', senior: true, reply: 'If it can only ever be hundreds, leave it. If the business wants a marketplace, you know where to look first.' },
        { answer: 'Say nothing and hope.', reply: 'It’s a popular strategy, with a well-documented history.' },
      ],
    },
    {
      question: 'AI wrote a function that passes all the tests. The tests use five rows. Production has two million.',
      options: [
        { answer: 'Ship it. The tests are green.', reply: 'Five rows make everything look fast. The tests answered a question nobody had asked.' },
        { answer: 'Rewrite it yourself, to be safe.', reply: 'You may not need to. First find out whether there’s a problem.' },
        { answer: 'Ask how it grows, then try it with two million rows.', senior: true, reply: 'The first takes one sentence and the second takes one script. If they disagree, you’ve learned something important.' },
      ],
    },
  ]}
/>

## How much do you need, now that AI writes it?

Less typing, and just as much understanding. AI can produce any textbook algorithm before you've found the textbook. The senior part of the job is what's left:

- **Ask the right question.** "Find the shortest route" and "find *any* route" are different problems, and AI will solve the one you typed.
- **Say how big it is.** Give it the numbers, or it'll guess that your data is as small as your example.
- **Check the edges.** Try an empty list, one item, all the same, already sorted, and twice as many as you expect.
- **Prefer the library.** If it writes its own sort, ask why. There's usually no good answer.

## And interviews?

Many companies still ask, with or without AI in the room. Learn to recognise the types of problems instead of memorising answers, and practise explaining your thinking out loud. Start with hash maps, two pointers, binary search, and walking through trees and graphs. That covers a surprising number of whiteboards. The Quest has more about [landing the role](../../../quest/land-the-role.md).

## Where to start

Read [searching](searching.md), [sorting](sorting.md) and [hashing](hashing.md), then [trees](tree.md) and [graphs](graphs.md). You can leave the others until a problem sends you there.

## Read more

- [Big-O Cheat Sheet](https://www.bigocheatsheet.com/), for when you've forgotten, which is always
- [NeetCode](https://neetcode.io/roadmap), for interview problems grouped by type
- *Grokking Algorithms* by Aditya Bhargava, a friendly book with a lot of drawings
