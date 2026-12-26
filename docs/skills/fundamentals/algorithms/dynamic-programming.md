---
title: Dynamic programming
sidebar_position: 9
description: Solve each small problem once and write the answer down. Give a forgetful function a notebook and watch 40 billion calls disappear.
cover: /img/fundamentals/dynamic-programming.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { notebook } from '@site/src/components/Fundamentals/algorithms';

# Dynamic programming

Solve each small problem once, and write the answer down.

![An elephant in a cardigan and glasses, writing in an orange notebook](/img/fundamentals/dynamic-programming.webp)

The name is no help at all. Richard Bellman, who came up with it in the 1950s, later wrote that he picked it partly because it sounded too good for anybody to object to. "Remembering things" would have been more honest, and harder to get funded.

## The idea

It works when two things are true:

1. You can build the answer to the big problem from the answers to smaller ones.
2. The same small problems keep coming back.

The Fibonacci numbers are the classic example. Each one is the sum of the two before it:

<Demo {...notebook} />

## Two ways to do it

**From the top (memoization).** Write the obvious function and give it a notebook. Before working something out, check whether you already have.

```js
const notes = new Map();

function fib(n) {
  if (n < 2) return n;
  if (!notes.has(n)) notes.set(n, fib(n - 1) + fib(n - 2));
  return notes.get(n);
}

console.log(fib(50)); // 12586269025
```

**From the bottom (tabulation).** Start with the smallest problem and fill in a table until you reach the one you want. Remember the coins that beat the [greedy](greedy.md) algorithm? This gets them right every time:

```js
function fewestCoins(coins, amount) {
  const fewest = [0]; // you need no coins to pay nothing
  for (let sum = 1; sum <= amount; sum += 1) {
    const options = coins
      .filter((coin) => coin <= sum)
      .map((coin) => fewest[sum - coin] + 1);
    fewest[sum] = Math.min(...options, Infinity);
  }
  return fewest[amount];
}

console.log(fewestCoins([1, 3, 4], 6)); // 2
```

Start from the top, because it stays close to how you'd describe the problem. Switch to a table if you run into the limits of recursion or need to save memory.

## Where you'll meet it

- **Comparing texts.** `git diff` and spell checkers look for the [smallest number of changes](string.md).
- **Planning.** Fitting the most value into a limited budget, weight or time.
- **Biology.** Lining up strands of DNA to see how alike they are.
- **Your own code.** Any time you save a result so you don't have to work it out again, such as `useMemo` in React or `@cache` in Python. That's only the notebook half, but it's the half you'll use most.
- **Interviews.** Far more often than at work.

## How to find the solution

1. Say what a small answer *means*, in one sentence: "`fewest[5]` is the fewest coins that make 5."
2. Work out how to get it from even smaller answers.
3. Write down the ones you know without thinking.
4. Decide on an order, so that what you need is always there already.

If step 1 is hard, stay there. The rest is typing.

## Watch out for

- **Notes that never get thrown away.** In a server that runs for weeks, that's a memory leak.
- **Remembering things that change.** This only works if the same question always has the same answer. Prices and permissions don't qualify.
- **Using it when greedy would do.** Try the simple one first, and try to break it.

## With AI

AI is very good at the famous versions of these problems. The danger is that it recognises a famous one when yours is slightly different. Make it write the sentence from step 1 before it writes any code. If the sentence is wrong, the code will be wrong too, and it'll look terrific.

There's a similar trick for the bill. If you send the same long instructions to a model again and again, **prompt caching** lets the provider reuse the work it already did. It's a notebook for very expensive answers.

## Try it

Find a function in your code that gets called with the same input over and over. Add a log line to count how often. Is it worth a notebook?
