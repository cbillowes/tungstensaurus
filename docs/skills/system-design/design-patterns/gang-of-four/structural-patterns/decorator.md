---
description: Add something extra without changing what's inside, in as many layers as you like. The order matters, so try it.
cover: /img/patterns/decorator.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { decorator } from '@site/src/components/Patterns/structural';

# Decorator

Add behaviour by **wrapping** something, while keeping it the same shape on the outside.

![A penguin wearing three jumpers, two scarves and a hat on a hat](/img/patterns/decorator.webp)

## The idea

You're cold, so you put on a jumper. You're still you, only warmer. Still cold? Another jumper. You can add layers, remove them and change the order, and nobody has to operate on the penguin.

## Example

A decorator doesn't need a class. A function that takes a function and returns a similar one will do:

```js
const withLog = (fn) => async (...args) => {
  console.log('log: calling');
  return fn(...args);
};

const withRetry = (fn) => async (...args) => {
  try {
    return await fn(...args);
  } catch {
    return fn(...args); // one more go
  }
};

const fetchUser = async (id) => `user ${id}`;
const safeFetchUser = withLog(withRetry(fetchUser));
```

`safeFetchUser` is used exactly like `fetchUser`. In the demo, the first call always fails:

<Demo {...decorator} />

## Good for

- Extras that have nothing to do with the main job: logging, timing, retries, caching, permission checks
- Combining a few small extras in different ways, instead of one class for every combination

## Watch out for

- **The order.** Is the retry logged once or twice? Does the cache come before or after the permission check? One of those is a security bug.
- **Too many layers.** Nobody enjoys a stack trace that's 40 wrappers deep.
- **Retrying things that shouldn't be repeated,** such as taking payment.

## Where you'll meet it

`@decorators` in Python and TypeScript, middleware in web frameworks, streams in Java, and higher-order components in older React code.

## With AI

Wrapping is a safe way to have AI add something to code you don't want touched. Review two things: the order of the layers, and what happens when the inner function fails. Generated wrappers have a habit of swallowing errors, so everything looks fine, and nothing works.

## Try it

Find a function where the interesting two lines are buried in logging and error handling. Move the wrapping paper to a wrapper.
