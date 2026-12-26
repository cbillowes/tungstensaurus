---
title: Randomized
sidebar_position: 13
description: Let chance do the work. Find π with badly thrown darts, and learn which random numbers are safe for passwords.
cover: /img/fundamentals/randomized.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { darts } from '@site/src/components/Fundamentals/algorithms';

# Randomized algorithms

Roll some dice on purpose, because it's quicker or safer than being clever.

![A raccoon in a purple waistcoat throwing orange and teal dice into the air](/img/fundamentals/randomized.webp)

## The idea

It sounds irresponsible, but chance is good at three things:

- **Avoiding bad luck.** If you always do the same thing, the wrong data can hit your worst case each time. Random choices make that very unlikely.
- **Estimating.** You don't need to ask everybody to know roughly what everybody thinks.
- **Spreading out.** When nobody is in charge, random choices keep things from all happening at once.

<Demo {...darts} />

This is a **Monte Carlo** method: try it many times and count. People use it for prices, physics, project deadlines and anything else that's too messy for a formula.

A **Las Vegas** algorithm is the opposite. The answer is always right, and only the time it takes is down to luck. Quicksort with a random pivot is one, and so is its cousin **quickselect**, which finds the median without sorting everything. Computer scientists do name things after casinos.

## Example

A thousand clients lose their connection at the same moment. If they all try again after exactly one second, they'll knock the server over again. So add some chance, known as **jitter**:

```js
function retryDelay(attempt) {
  const longest = Math.min(30_000, 1000 * 2 ** attempt);
  return Math.random() * longest; // milliseconds
}
```

One line of randomness has saved more servers than most clever algorithms.

## Where you'll meet it

- **Load balancing.** Pick two servers at random and use the less busy one. It works remarkably well.
- **Experiments.** A/B tests only mean something if people are divided at random.
- **Tests.** Property-based testing and fuzzing throw random input at your code until something breaks.
- **Counting.** HyperLogLog estimates millions of unique visitors in a few kilobytes.

## Watch out for

- **`Math.random()` for secrets.** It can be predicted. For tokens, passwords and keys, use `crypto.getRandomValues()` or `crypto.randomUUID()`.
- **Bugs you can't repeat.** Use a **seed** in tests, and write it down when one fails.
- **Homemade shuffling.** `sort(() => Math.random() - 0.5)` isn't fair. Use the Fisher-Yates shuffle, which is about four lines long.
- **Too few tries.** With ten darts, π might be 2.8. It's the same with an A/B test that you stop on the first afternoon.

## With AI

Language models usually pick their next word with a bit of chance, so the same question can get different answers. That changes how you test. Don't expect one exact answer. Ask the same thing many times, check what has to be true, and look at how often it passes. These tests are called **evals**, and they're much closer to throwing darts than to an ordinary unit test.

## Try it

Look at how your code retries when something fails. Is there a limit? Does it wait longer each time? Is there any jitter? If you had to say no three times, you've found this week's most useful pull request.
