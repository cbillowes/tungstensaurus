---
title: Event-driven
sidebar_position: 6
description: Something happens and code reacts. Plug listeners in and out, and see why this is so flexible and so hard to trace.
cover: /img/paradigms/event-driven.webp
---

import Listeners from '@site/src/components/Paradigms/Listeners';

# Event-driven programming

Your code doesn't run from top to bottom. It waits for something to happen and then reacts.

![A hotel bellhop ringing a glowing brass bell, with one hand cupped to his ear](/img/paradigms/event-driven.webp)

## The idea

- An **event** says that something happened: a click, a message, a payment.
- A **handler** (or listener) is the code that reacts to it.
- Something in the middle, such as an event loop or a message broker, passes events to the handlers.

Whoever sends the event doesn't know who is listening. That's the main benefit, and also the main headache.

## Example

```js
import { EventEmitter } from 'node:events';

const shop = new EventEmitter();
let sum = 0;

shop.on('order-paid', (order) => {
  sum += order.total;
});
shop.on('order-paid', (order) => {
  console.log(`Send a receipt to ${order.customer}`);
});

for (const order of orders) {
  if (order.paid) shop.emit('order-paid', order);
}

console.log(sum); // 400
```

You can add a third reaction, such as updating the stock, without touching the code that takes the payment. Try it, then see what happens when nobody's listening:

<Listeners />

## Inside one program or between many

The same idea works at two scales, and they fail in different ways. In the example above, the handlers run straight away in the same process. If you send events between services through a broker such as Kafka or RabbitMQ, they can arrive late, twice or in a different order. Handlers then need to cope with repeats, which is where [idempotency](../concepts/key-concepts/idempotency.md) comes in.

## Good for

- User interfaces
- Servers that handle many connections
- Letting several parts of a system react to one thing without depending on each other

## Watch out for

- **Following the flow.** "What happens when an order is paid?" now means searching for every listener. Keep a list of events and who uses them.
- **Relying on order.** If one handler has to finish before another, make that explicit instead of hoping.
- **Chains of events.** One event sets off another, which sets off a third. Make sure they don't go round in a circle.
- **Forgotten listeners.** If you never remove them, they can leak memory or run twice.

## Where you'll meet it

Browsers, Node.js, mobile and desktop apps, game engines, webhooks and serverless functions.

## With AI

Events are where AI most easily misses half the story. It reads the code that sends `order-paid`, changes what's in it, and never finds the listener in another repository that has just stopped working. Keep that list of events somewhere it can read, and ask it to find every listener before it changes anything.

AI agents are often event-driven themselves: a message arrives, and they react. Give them the same protection as any other handler, so that a repeated message doesn't send the same email twice.

## Try it

Pick an event in your system and list everything that happens because of it. Ask a colleague to do the same, then compare. The [observer pattern](../system-design/design-patterns/gang-of-four/behavioral-patterns/observer.md) is a good next read.
