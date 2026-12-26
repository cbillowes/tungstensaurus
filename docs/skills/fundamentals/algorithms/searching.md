---
sidebar_position: 2
description: Find things without looking at everything. Think of a number and see how quickly the computer gets it.
cover: /img/fundamentals/searching.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { guessing } from '@site/src/components/Fundamentals/algorithms';

# Searching

Find something, preferably without looking at everything else first.

![A bloodhound detective peering through a magnifying glass, with one enormous eye](/img/fundamentals/searching.webp)

## The idea

If you know nothing about where things are, you have to check each one. That's a **linear search**, and it's O(n).

If they're **sorted**, you can do much better. Look in the middle. Too high? Throw away the top half. Too low? Throw away the bottom half. That's a **binary search**, and it's O(log n). It's also how you'd look up a word in a paper dictionary, if you're old enough to have met one.

<Demo {...guessing} />

## Example

```js
/** The first position where the test passes. Everything after it has to pass too. */
function firstWhere(length, test) {
  let low = 0;
  let high = length;
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (test(middle)) high = middle;
    else low = middle + 1;
  }
  return low;
}

const prices = [5, 12, 18, 25, 40];
console.log(firstWhere(prices.length, (i) => prices[i] >= 18)); // 2
```

Written like this, it does more than find a value. It finds **the point where things change**, and that's surprisingly useful:

- Which commit broke the build? `git bisect` does a binary search through your history. A thousand commits take about ten tests.
- What's the biggest batch that still fits in memory?
- When did this metric start to go wrong?

## Which one?

| Your situation | Use |
| --- | --- |
| A short list, or you only look once | Linear search. It's `find`, and it's fine. |
| A sorted list | Binary search, from your language's library |
| Many lookups by key | A [hash map](hashing.md) |
| Rows in a database | An index, which is a [sorted tree](tree.md) |
| A tree or a map | [Breadth-first or depth-first](graphs.md) |
| Words in a lot of text | A search engine with an **inverted index**: a list of documents for each word |
| Things that *mean* something similar | A **vector search**, which compares meaning instead of letters |

There are others, such as jump, interpolation and exponential search. They're for special situations, and you can look them up when you're in one.

## Watch out for

- **The list isn't sorted.** Binary search won't complain. It'll tell you, with great confidence, that the thing isn't there.
- **Off by one.** Forget the `+ 1` and it can loop forever. This algorithm is famous for being easy to explain and hard to get right.
- **Sorting just to search once.** Sorting costs more than reading through the list one time.
- **An index that isn't used.** `WHERE LOWER(email) = …` can't use an ordinary index on `email`. Ask the database with `EXPLAIN`.

## With AI

If you've asked an assistant about your own documents, you've used **retrieval**: search first, then let the model answer from what was found. When the answer is wrong, check the search before you blame the model. It can't quote a page that it never got. Many systems combine keyword search, which is good at names and error codes, with vector search, which is good at meaning.

## Try it

Run `git bisect` on a repository, even if nothing is broken. Pick any line and find the commit that added it. Then remember it on the day something *is* broken.
