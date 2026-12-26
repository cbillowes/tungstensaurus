---
title: Divide and conquer
sidebar_position: 7
description: Cut a problem in half until it's too small to be a problem. Sort eight numbers without ever sorting eight numbers.
cover: /img/fundamentals/divide-and-conquer.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { divide } from '@site/src/components/Fundamentals/algorithms';

# Divide and conquer

Cut a big problem into smaller ones of the same kind, solve those, and put the answers together.

![A pirate captain carefully cutting an orange cake into equal slices](/img/fundamentals/divide-and-conquer.webp)

## The idea

1. **Divide:** cut the problem into smaller versions of itself.
2. **Conquer:** keep cutting until each piece is so small that the answer is obvious.
3. **Combine:** put the small answers together.

The trick is that you never solve the big problem. You only learn how to cut it and how to put it back together.

<Demo {...divide} />

## Example

```js
function mergeSort(list) {
  if (list.length < 2) return list; // too small to be a problem

  const middle = Math.floor(list.length / 2);
  const left = mergeSort(list.slice(0, middle));
  const right = mergeSort(list.slice(middle));

  const merged = [];
  let [l, r] = [0, 0];
  while (l < left.length && r < right.length) {
    merged.push(left[l] <= right[r] ? left[l++] : right[r++]);
  }
  return [...merged, ...left.slice(l), ...right.slice(r)];
}

console.log(mergeSort([7, 2, 9, 4])); // [ 2, 4, 7, 9 ]
```

Cutting a million items in half takes about 20 rounds, and each round touches every item once. That's where the **n log n** in O(n log n) comes from.

## Good for

- **Sorting and searching.** Merge sort and quicksort work like this. [Binary search](searching.md) does too, and throws half away each time.
- **Data that doesn't fit in memory.** Sort it in pieces, save them, then merge the files.
- **Many machines.** Pieces that don't need each other can run [at the same time](parallel.md). MapReduce and Spark are built on this.
- **Big sums.** Strassen's method multiplies large matrices with fewer multiplications by cutting them up. Your maths library may already do something like it.

## Watch out for

- **No way out.** Without the line that says "small enough, stop", it calls itself until the computer gives up.
- **Uneven pieces.** Cutting a cake into one crumb and the rest of the cake isn't dividing. This is what happens to quicksort on a bad day.
- **Pieces that overlap.** If you keep solving the same small problem, you need [dynamic programming](dynamic-programming.md).
- **Tiny pieces.** Below a certain size, the cutting costs more than the work. Real sorts switch to something simpler.

## With AI

This is a very good way to work with AI. "Build me a shop" gives you something impressive that you can't check. Cut it into pieces that are each small enough to review, and decide how they fit together *before* you hand them out.

As with merge sort, the difficult part is the combining. Several agents can each do their piece perfectly and still build two halves of different bridges.

## Try it

Take the biggest task on your list and cut it until each part would take less than a day. If you can't see where to cut, that's the first thing to find out. There's more on [scoping vague work](../../../senior/leadership/scoping-vague-work.md).
