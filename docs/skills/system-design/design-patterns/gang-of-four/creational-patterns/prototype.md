---
description: Make a new object by copying one you already have. Then find out why the original changed too.
cover: /img/patterns/prototype.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { prototype } from '@site/src/components/Patterns/creational';

# Prototype

Make a new object by **copying one that already exists**, instead of starting from nothing.

![A sheep in a lab coat, with two identical lambs](/img/patterns/prototype.webp)

## The idea

Sometimes the easiest way to describe what you want is "like that one, but blue". Setting it up from scratch might be slow or fiddly, and the finished example is right there.

## Example

```js
const invoice = {
  lines: [{ item: 'teapot', price: 20 }],
  address: { city: 'Oslo' },
};

const copy = structuredClone(invoice);
copy.address.city = 'Rome';

console.log(invoice.address.city); // Oslo
```

The hard part is in one word: *copy*. How deep does it go?

<Demo {...prototype} />

- A **shallow copy** copies the outside. Anything nested is still shared.
- A **deep copy** copies everything, all the way down.

## Good for

- "Duplicate this" buttons, and templates that people fill in
- Objects that are expensive to set up, such as a level in a game
- Changing something without touching the original, as you do in React

## Watch out for

- **Shallow copies that look deep.** This is one of the most common bugs in JavaScript. You may have shipped it this week.
- **Things that shouldn't be copied:** open connections, files, and above all IDs. Two invoices with the same number is a different kind of problem.
- **Copying huge objects in a loop.** Deep copies take time.

## JavaScript has its own meaning

In JavaScript, a prototype is an object that others look things up in. It's related, but nothing gets copied: they share it. If somebody says "prototype" in an interview, ask which one. It makes you look good, too.

## With AI

AI spreads objects with `...` all the time, including nested ones, and it looks right in review. When you see a spread followed by a change two levels down, stop and check. Better still, ask for a test which proves that the original stays the same.

## Try it

Find a `{ ...something }` in your code. Is anything inside it nested? Who else is holding on to that?
