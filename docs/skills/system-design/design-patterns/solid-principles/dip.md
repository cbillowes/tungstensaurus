---
title: Dependency Inversion
sidebar_position: 6
description: Let the important code say what it needs, and make the details fit. Swap the parts without touching the order code.
cover: /img/patterns/dip.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { dependencyInversion } from '@site/src/components/Patterns/principles';

# Dependency Inversion Principle (DIP)

> High-level modules should not depend on low-level modules. Both should depend on abstractions.

![A robot clicking a whisk into an empty socket on its arm](/img/patterns/dip.webp)

## The idea

The robot's arm ends in a socket. The arm decides what the socket looks like, and the whisk has to fit. Weld the whisk on and you have a very good whisking robot, forever.

Your business rules are the arm. Databases, email and payment providers are attachments. The important code **says what it needs**, and the details adapt to it. That's the inversion: usually it's the other way round.

## Example

```ts
// The order code owns this. It says what it needs, in its own words.
interface Notifier {
  notify(customer: string): void;
}

class OrderService {
  constructor(private notifier: Notifier) {}

  place(customer: string) {
    // ...the interesting part...
    this.notifier.notify(customer);
  }
}

// The details fit the socket.
class EmailNotifier implements Notifier {
  notify(customer: string) { console.log(`Email sent to ${customer}`); }
}

new OrderService(new EmailNotifier()).place('Ada'); // Email sent to Ada
```

<Demo {...dependencyInversion} />

## Three things that sound the same

- **Dependency inversion** is the principle: the important code sets the terms.
- **Dependency injection** is a way to do it: pass things in instead of creating them inside. An ordinary constructor argument counts.
- **A dependency injection framework** does the passing for you. It's optional, and so are its error messages.

## Watch out for

- **An interface for everything.** Use one where your code meets the outside world, such as networks, databases and clocks. A class that adds two numbers doesn't need a socket.
- **Interfaces shaped like the detail.** If yours has a method called `sendSmtpMessage`, it isn't hiding much.

## With AI

This is one of the best principles for working with AI, because it makes code quick to test. If the order code runs against a fake, an agent can try something, run the tests, and fix its own mistakes in seconds. If it needs a live database, neither of you will find out much before lunch.

AI services themselves are worth hiding behind an interface too. Models and prices change often, and a test shouldn't have to pay for tokens.

## Try it

Look for `new` in the middle of your business logic. What would you gain by passing that in instead?
