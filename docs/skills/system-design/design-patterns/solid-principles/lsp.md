---
title: Liskov Substitution
sidebar_position: 4
description: A subclass has to keep its parent's promises. Send four birds across a river and see which ones let you down.
cover: /img/patterns/lsp.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { liskov } from '@site/src/components/Patterns/principles';

# Liskov Substitution Principle (LSP)

> You should be able to use a subclass anywhere its parent is expected, and nothing should break.

![A duck squinting suspiciously at a wind-up toy duck](/img/patterns/lsp.webp)

## The idea

If it looks like a duck and quacks like a duck, but needs batteries, you have the wrong abstraction.

Barbara Liskov described this in 1987. A class makes promises to the code that uses it. A subclass can do the job differently, but it has to **keep every promise its parent made**. The compiler checks the method names. It doesn't check the promises.

## Example

```js
class Bird {
  fly() { return 'the other side'; }
}

class Sparrow extends Bird {}

class Penguin extends Bird {
  fly() { throw new Error('I swim'); } // a penguin is a bird, but not a Bird
}

const crossRiver = (bird) => bird.fly();
```

<Demo {...liskov} />

In real life a penguin is a bird. In code, what matters is what callers rely on, and here they rely on getting across. So promise that instead:

```js
class Sparrow { cross() { return 'flew over'; } }
class Penguin { cross() { return 'swam across'; } }

const crossRiver = (animal) => animal.cross();

console.log(crossRiver(new Penguin())); // 'swam across'
```

## How promises get broken

- **Refusing:** the method throws "not supported".
- **Demanding more:** the parent took any number, and the child only takes positive ones.
- **Delivering less:** the parent always returned a list, and the child sometimes returns `null`.
- **Surprising side effects:** the parent only read the data, and the child also changes it.

## Watch out for

- **`if (bird instanceof Penguin)`** in the calling code. That's somebody working around a broken promise.
- **Inheriting to borrow code.** If you only want two of its methods, keep one as a part instead of becoming it.

## With AI

Ask AI to make a class fit an interface and it will, even when it can't. The method that doesn't make sense gets an empty body, or returns `null`, and everything compiles. Search generated code for "not implemented" and for suspiciously short methods. One good trick is to write a single set of tests for the parent's promises, then run it against every subclass.

## Try it

Search your codebase for `not supported` or `NotImplemented`. Behind each one is a duck with batteries.
