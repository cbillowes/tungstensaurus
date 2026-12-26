---
title: Open/Closed
sidebar_position: 3
description: Add new behaviour without editing code that already works. Add a few discounts and count what you had to touch.
cover: /img/patterns/ocp.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { openClosed } from '@site/src/components/Patterns/principles';

# Open/Closed Principle (OCP)

> Software entities should be open for extension, but closed for modification.

![A girl clipping another wagon onto the end of a wooden toy train](/img/patterns/ocp.webp)

## The idea

It sounds like a riddle. It means that you should be able to **add a wagon without taking the engine apart**.

Bertrand Meyer came up with it in 1988, and he meant inheritance. These days it mostly means having a clear place to plug new things in: a list, an interface or a function you pass along.

## Example

```js
// Before: every new discount edits code that already works
function priceFor(order) {
  if (order.member) return order.total * 0.9;
  if (order.total > 200) return order.total - 15;
  return order.total;
}
```

```js
// After: a new discount is a new entry
const rules = [
  { applies: (order) => order.member, price: (order) => order.total * 0.9 },
  { applies: (order) => order.total > 200, price: (order) => order.total - 15 },
];

function priceFor(order) {
  const rule = rules.find((r) => r.applies(order));
  return rule ? rule.price(order) : order.total;
}

console.log(priceFor({ total: 100, member: true })); // 90
```

<Demo {...openClosed} />

## Good for

- Things that arrive one after another: discounts, countries, file formats, payment providers
- Code that others extend and can't edit, such as a library or a plugin system

## Watch out for

- **Opening everything, just in case.** You have to guess where change will come from, and you'll guess wrong. Wait until something has changed twice, then open up that spot.
- **Bugs aren't extensions.** If the code is wrong, edit it. Nobody will report you.
- **Two or three stable cases.** That's an `if`. It's easier to read, and everyone knows how it works.

## With AI

An agent that adds a new file is much easier to review than one that edits six old ones. If your code has an obvious place to plug things in, point at it: "Add a birthday discount to `rules`, and don't change `priceFor`." If the diff touches anything else, you know where to look first.

## Try it

Find the `if` or `switch` in your code that has grown the most. Check how often it really changes. If the answer is "every month", make it a list.

## Go further

[Strategy](../gang-of-four/behavioral-patterns/strategy.md) and [Decorator](../gang-of-four/structural-patterns/decorator.md) are two well-worn ways to do this.
