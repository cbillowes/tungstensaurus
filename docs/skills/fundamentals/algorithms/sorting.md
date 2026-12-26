---
sidebar_position: 3
description: Put things in order. Watch four classic methods sort the same bars, then let your language do it.
cover: /img/fundamentals/sorting.webp
---

import Sorter from '@site/src/components/Fundamentals/Sorter';

# Sorting

Put things in order, so that everything you do next is easier.

![Five penguins lined up from the smallest to the tallest](/img/fundamentals/sorting.webp)

## The idea

Sorting is the most studied problem in computing, and it has been solved. Your language comes with an excellent sort. Use it.

It's still worth seeing how a few of them work. The differences between them are the same ones you'll meet everywhere: speed, memory, and what happens on a bad day.

<Sorter />

## The famous ones

| | On average | On a bad day | Extra memory | Keeps ties in order |
| --- | --- | --- | --- | --- |
| **Bubble** | O(n²) | O(n²) | Hardly any | Yes |
| **Selection** | O(n²) | O(n²) | Hardly any | Usually not |
| **Insertion** | O(n²) | O(n²), but O(n) if it's nearly sorted | Hardly any | Yes |
| **Merge** | O(n log n) | O(n log n) | A second list | Yes |
| **Quick** | O(n log n) | O(n²) | A little | Usually not |
| **Heap** | O(n log n) | O(n log n) | Hardly any | No |

Real libraries mix them. **Timsort**, which Python made famous, uses merge sort and switches to insertion sort for short stretches.

If you only compare items with each other, O(n log n) is the best possible worst case. You can beat it if you know more. Sorting a million people by age only takes about 120 piles, which is the idea behind **counting sort**.

## In real life

```js
const orders = [
  { customer: 'Ben', total: 80 },
  { customer: 'Ada', total: 200 },
  { customer: 'Cleo', total: 80 },
];

// Highest total first, then by name
const sorted = orders.toSorted(
  (a, b) => b.total - a.total || a.customer.localeCompare(b.customer),
);

console.log(sorted.map(({ customer }) => customer)); // [ 'Ada', 'Ben', 'Cleo' ]
```

**Keeping ties in order** is called being **stable**. If you sort by name and then by total, people with the same total are still sorted by name. JavaScript, Python and Java (for objects) promise this. Not everybody does.

## Watch out for

- **JavaScript sorts numbers as text.** `[10, 9, 1].sort()` gives you `[1, 10, 9]`. Yes, really. Pass it a function.
- **`sort()` changes the original list.** `toSorted()` doesn't.
- **Names.** Where does "Ångström" go? It depends on who's reading. `localeCompare` knows about this, and `<` doesn't.
- **Sorting everything for a top ten.** Let the database do it with `ORDER BY … LIMIT 10`, or keep a [heap](../data-structures/types.md#heaps) of ten.
- **Pages without a tie-breaker.** If two orders have the same date, one may show up on two pages and the other on none. Add the id as a last resort.

## With AI

Ask for a sort and you may get a handwritten quicksort, because the internet is full of homework. Replace it with one line from the library.

The mistakes to look for are in the *comparison*: ties, missing values, capital letters, dates stored as text. Ask it for a test with two equal items and one empty one.

## Try it

Set the bars to **nearly sorted** and compare insertion sort with quicksort. Then find a list in your own application that's nearly always sorted already. There's usually one.
