---
title: Functional
sidebar_position: 4
description: Small functions that take a value and return a new one, joined in a line. Pull one out and see what happens to the rest.
cover: /img/paradigms/functional.webp
---

import Pipeline from '@site/src/components/Paradigms/Pipeline';

# Functional programming

Build programs from functions that take values and return new ones, without changing anything behind your back.

![An inventor holding a brass and glass machine: a teal marble goes in and an orange one comes out](/img/paradigms/functional.webp)

## The idea

- **Pure functions:** the same input always gives the same output, and nothing else in the world changes.
- **Immutability:** you don't edit data, you make a new version of it.
- **First-class functions:** a function is a value, so you can store it, pass it in or return it. A function that takes or returns another one is called a *higher-order function*.
- **Composition:** small functions join together to make bigger ones.

## Example

```js
const isPaid = (order) => order.paid;
const getTotal = (order) => order.total;
const add = (a, b) => a + b;

const sumPaid = (orders) => orders.filter(isPaid).map(getTotal).reduce(add, 0);

console.log(sumPaid(orders)); // 400
```

Read it from left to right: keep the paid ones, take their totals, add them up. The original list is untouched, and each piece can be tested on its own. What happens if one goes missing?

<Pipeline />

Changing something means making a copy with the difference:

```js
const pay = (order) => ({ ...order, paid: true });

const paid = pay(orders[2]);

console.log(paid.paid, orders[2].paid); // true false
```

## What about side effects?

A program that never saves, sends or prints anything is very pure and not very useful. The usual answer is a **functional core with an imperative shell**: decide what to do in pure functions, then do it at the edges. The hard thinking is easy to test, and the messy part stays small.

## Good for

- Transforming data, such as reports, pricing and parsing
- Code that runs at the same time, because data that never changes can't be changed by two threads at once
- Logic you want to test without setting up a database

## Watch out for

- **Clever one-liners.** Seven chained calls with one-letter names aren't elegant. Name the steps.
- **The cost of copying.** Usually it doesn't matter. In a hot loop with large data, it can. Languages such as Clojure share the unchanged parts between versions to keep this cheap.
- **Shallow copies.** `{ ...order }` in JavaScript copies only the top level. Anything nested is still shared.
- **Vocabulary.** You can get most of the benefit without ever explaining a monad.

## Where you'll meet it

Haskell, Clojure, Elixir, F#, Scala and Elm. You'll also find the ideas in JavaScript, Python, Java streams, C# LINQ and React.

## With AI

Pure functions and AI get on well. Everything the function needs is in its arguments, so there's less to explain and less for it to guess. You can also check the result without setting up half your system: give it a few inputs, compare the outputs. Do have a look for changes hiding inside, though. A `.sort()` in the middle of a "pure" function quietly reorders the original list.

## Try it

Take a function that calculates something and also saves it. Split it in two. Then write a test for the calculation and enjoy not needing any mocks.
