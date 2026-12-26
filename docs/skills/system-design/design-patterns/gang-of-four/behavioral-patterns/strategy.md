---
description: Swap one way of doing something for another. Often it's just a function you pass along. Pick a way to deliver.
cover: /img/patterns/strategy.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { strategy } from '@site/src/components/Patterns/behavioural';

# Strategy

Put each way of doing something in its own place, so you can **swap one for another**.

![A girl at a chessboard, smiling because she's just found the winning move](/img/patterns/strategy.webp)

## The idea

You want to get to work. You can walk, cycle or take the train. The goal stays the same and only the *how* changes, depending on the weather and how late you are. If your code has several ways to reach one goal, give each its own function, and pass in the one you want.

## Example

```js
const options = [
  { name: 'bike', price: 3, days: 5, co2: 1 },
  { name: 'plane', price: 19, days: 1, co2: 90 },
  { name: 'train', price: 6, days: 3, co2: 0.5 },
];

// Three strategies, one shape
const cheapest = (a, b) => a.price - b.price;
const fastest = (a, b) => a.days - b.days;
const greenest = (a, b) => a.co2 - b.co2;

const deliver = (strategy) => options.toSorted(strategy)[0].name;

console.log(deliver(fastest)); // plane
console.log(deliver(greenest)); // train
```

In 1994 this needed an interface and three classes. In most languages today it's a function you pass along. If you've ever given `sort()` a function, you've used this pattern.

<Demo {...strategy} />

## Good for

- Prices, sorting, routes, recommendations: one goal, several ways
- Choices that depend on the customer, the country or an experiment
- Testing each way by itself, with no setup

## Watch out for

- **Strategies that need different things.** If one wants a map and another wants a credit card, they may not be the same kind of thing.
- **Moving the `if` instead of removing it.** Somebody still has to choose. Do it once, in one place.
- **Two options that never change.** An `if` with two branches is a perfectly good strategy.

## With AI

This shape is ideal for comparing things, and that includes AI. Put your old rules, a new model and a cheaper model behind the same function, run all three on the same examples, and look at the numbers. When a better model comes out (it will, probably on a Friday), swapping it in is one line.

## Try it

Find a function with a parameter called `type` or `mode`, and a switch inside. What would it look like if the caller passed in the function instead?
