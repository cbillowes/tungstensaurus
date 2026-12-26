---
title: Numerical
sidebar_position: 12
description: Why 0.1 + 0.2 isn't 0.3, what that does to an invoice, and how to stay out of trouble.
cover: /img/fundamentals/numerical.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { floats } from '@site/src/components/Fundamentals/algorithms';

# Numerical algorithms

Calculate with numbers that the computer can't quite write down.

![An accountant in a purple sari raising an eyebrow at a large abacus](/img/fundamentals/numerical.webp)

## The idea

There are infinitely many numbers, and your computer has 64 bits for each. So it rounds. Usually you don't notice. Then somebody adds up an invoice.

<Demo {...floats} />

Most work with numbers comes down to two questions: **how wrong can this be?** and **does it matter here?** A weather forecast can live with a tiny error. A bank statement can't.

## Money

```js
const prices = [1999, 499, 250]; // in cents
const total = prices.reduce((sum, price) => sum + price, 0);

const format = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' });
console.log(format.format(total / 100)); // €27.48
```

- Store whole numbers of the smallest unit, or use a decimal type (`NUMERIC` in SQL, `BigDecimal` in Java, `Decimal` in Python).
- Keep the currency with the amount. Not every currency has cents: the yen doesn't, and the Kuwaiti dinar has a thousand fils.
- Agree on when to round, and on who gets the last cent when you split €10 three ways. Somebody always asks.

## Get closer, step by step

Many numerical algorithms start with a guess and improve it. This is **Newton's method** for a square root:

```js
function squareRoot(number) {
  let guess = number;
  for (let i = 0; i < 20; i += 1) guess = (guess + number / guess) / 2;
  return guess;
}

console.log(squareRoot(2).toFixed(6)); // 1.414214
```

**Training an AI model** follows the same pattern: make a guess, measure how wrong it is, move a little in the right direction, and repeat until the money runs out. That one is called **gradient descent**.

Two old classics are worth recognising: **Euclid's algorithm** finds the largest number that divides two others, and the **sieve of Eratosthenes** finds primes by crossing out everything that isn't one. Both are over 2,000 years old and still have no open bugs.

## Watch out for

- **`==` on decimals.** `0.1 + 0.2 === 0.3` is `false`. Check whether the difference is small enough instead.
- **Big ids in JavaScript.** Above `Number.MAX_SAFE_INTEGER` (about 9 quadrillion), whole numbers get rounded too. Keep long ids as text.
- **`NaN`.** It isn't equal to anything, including itself, and it spreads. One bad row can turn a whole report into `NaN`.
- **Numbers that wrap around.** In Java or C#, adding one to the largest `int` gives you a very negative number, by default and in silence.
- **Averages of averages.** Not a rounding problem. Just wrong, and in a dashboard near you.

## With AI

Don't let a language model do your sums in its head. It'll often be right, which is worse than never. Let it write the code or call a calculator, so the answer is one you can check.

When AI writes code that handles money, look for `float`, `double` and `parseFloat`. It has seen a lot of tutorials that sell things for `19.99`.

## Try it

Search your code for prices. What type are they, all the way from the database to the browser? The weak spot is often JSON in the middle.
