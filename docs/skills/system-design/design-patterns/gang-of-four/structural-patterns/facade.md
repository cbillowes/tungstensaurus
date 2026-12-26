---
description: Put one simple door in front of something complicated. First try to place an order without it.
cover: /img/patterns/facade.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { facade } from '@site/src/components/Patterns/structural';

# Facade

Put **one simple door** in front of something complicated.

![A calm receptionist behind a desk with one big button, and chaos spilling out at the back](/img/patterns/facade.webp)

## The idea

You ask the receptionist for a taxi. You don't want to hear about the phone system, the taxi company or the argument about the invoice. Behind the desk it's all still there. It just isn't your problem.

## Example

```js
const stock = { reserve: (order) => console.log(`reserved ${order.item}`) };
const payments = { charge: (order) => console.log(`charged €${order.total}`) };
const shipping = { book: () => console.log('van booked') };

const shop = {
  placeOrder(order) {
    stock.reserve(order);
    payments.charge(order);
    shipping.book(order);
    return 'ordered';
  },
};

console.log(shop.placeOrder({ item: 'teapot', total: 20 })); // ...ordered
```

<Demo {...facade} />

## Good for

- Steps that always go together, in an order that matters
- Big libraries of which you need a tenth
- Old systems. Put a clean door on the front, then tidy up behind it.

## Watch out for

- **A door that turns into the whole building.** If everything goes through `shop`, and `shop` does everything, you've built a very large class.
- **Locking the back door.** Somebody will need a detail one day. Let them reach it, without making everyone else learn it.
- **Hiding failures.** If payment works and shipping fails, what should `placeOrder` do? A simple door still has to give an honest answer.

## Where you'll meet it

Every library that's a pleasure to use. `fetch()` hides DNS, TCP, TLS and HTTP, and you have hardly thought about any of them today.

## With AI

A clear facade is one of the kindest things you can do for an AI assistant. It finds `shop.placeOrder()`, uses it, and never learns enough about the insides to get them wrong. Without one, it copies the steps from another file, or most of them.

## Try it

Which three or four calls always appear together in your code? Is there a file where somebody forgot one?
