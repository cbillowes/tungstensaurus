---
sidebar_position: 4
description: A big word for "safe to do twice". Press the pay button until you're annoyed, and see what one small key does.
cover: /img/concepts/idempotency.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { payButton } from '@site/src/components/Concepts/everyday';

# Idempotency

Doing it twice has the same effect as doing it once.

![An impatient man in a suit pressing a glowing button that he has clearly pressed before](/img/concepts/idempotency.webp)

## The idea

Pressing the button for the lift is idempotent. Press it ten times and one lift comes, whatever the man in the picture believes. Ordering a pizza is not.

It matters because **networks lose answers**. You send a request, and nothing comes back. Did it work? You can't know, so you try again, and now it had better be safe to do twice.

<Demo {...payButton} />

It's a long word for a short idea. Say it in a meeting without stumbling, and you're halfway to a promotion.

## Is it safe to repeat?

| Do this twice | Safe? |
| --- | --- |
| Set the price to 5 | Yes |
| Add 1 to the price | No |
| Delete order 7 | Yes, it's still gone |
| Delete the oldest order | No, and the second one was important |
| Send an email | No, ask anyone who's had three |

"Set it to" is nearly always safer than "change it by".

## How to make it so

1. The client makes up a **key** for each thing it wants to do, and sends the same key when it tries again.
2. The server saves the key and the work in the same [transaction](../databases.md), with a unique constraint on the key.
3. If the key's already there, it returns the first answer and does nothing.

```js
const done = new Map(); // in real life, a table with a unique key

function pay(key, amount) {
  if (done.has(key)) return done.get(key);
  const receipt = { id: done.size + 1, amount };
  done.set(key, receipt);
  return receipt;
}

console.log(pay('tickets-81', 20).id); // 1
console.log(pay('tickets-81', 20).id); // 1
```

Payment companies do this too. [Stripe's explanation](https://stripe.com/blog/idempotency) is a good read.

## Watch out for

- **A new key for every try.** Then it's only decoration. Make the key when the user decides, not when the request leaves.
- **Checking first and saving later.** Two requests can [both check at the same time](concurrency.md). Let the unique constraint decide.
- **Messages from a queue.** Most queues promise to deliver *at least* once. Read that again, slowly.
- **Forgetting too soon.** Keep the keys for longer than anyone might keep trying.

## With AI

Agents try again. It's one of the things they're best at. If you give an agent a tool that sends money or emails, assume that it'll call it twice, and make the second time harmless. A line in the prompt that says "only do this once" is a wish, not a guarantee.

## Try it

Take your most important background job and run it twice in a row, on a test system. Was the second time boring? Boring is what you want.
