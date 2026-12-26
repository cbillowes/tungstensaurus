---
title: Concurrent
sidebar_position: 7
description: Several things at once, without a mess. Cause a race condition on purpose, then learn how to stop them.
cover: /img/paradigms/concurrent.webp
---

import Race from '@site/src/components/Paradigms/Race';

# Concurrent programming

Deal with several things that overlap in time, without them tripping over each other.

![A cheerful octopus holding a mug, a spanner, a book and a glowing clock in different arms](/img/paradigms/concurrent.webp)

## The idea

**Concurrency** is about *managing* many tasks at once. **Parallelism** is about *running* them at the same instant.

One cook who chops onions while the pasta boils is concurrent. Two cooks chopping are parallel. You can have the first without the second, and a single thread handling thousands of connections does just that.

It helps to know what your program spends its time on:

- **Waiting** for networks, disks or databases: concurrency helps, even on one core.
- **Calculating:** you need parallelism, which means more cores.

## Example

Suppose each order's payment status has to be fetched from another service:

```js
const fetchPaid = async (order) => {
  await new Promise((resolve) => setTimeout(resolve, 100)); // a slow service
  return order.paid;
};

const statuses = await Promise.all(orders.map(fetchPaid));
const sum = orders.reduce(
  (total, order, i) => (statuses[i] ? total + order.total : total),
  0,
);

console.log(sum); // 400, after about 100 ms instead of 400 ms
```

The four requests wait together instead of in a queue. Four is fine. With 40,000 orders, you'd limit how many run at once, or the other team will be in touch.

## Common approaches

| Approach | How it works | You'll find it in |
| --- | --- | --- |
| Threads and locks | Tasks share memory and take turns | Java, C++, C# |
| Async and await | Tasks give way to each other while they wait | JavaScript, Python, C#, Rust |
| Channels | Tasks pass messages to each other | Go, Clojure's core.async |
| Actors | Each one has its own state and inbox | Erlang, Elixir, Akka |

## Cause some trouble

The hard part isn't running things together. It's what they share. Have a go:

<Race />

In real code nobody chooses the order. It works a thousand times, and then two people press the button in the same instant.

## Watch out for

- **Race conditions.** Two tasks use the same thing at the same time, like your two withdrawals. The result depends on timing, so it'll work on your machine. This can happen with a single thread too, if there's an `await` between the read and the write.
- **Deadlocks.** Two tasks each hold what the other one needs. Always taking locks in the same order prevents a common kind.
- **Too much at once.** Unlimited tasks can exhaust memory, connections or the service you're calling.
- **Adding it too early.** Measure first. Simple code that's fast enough is a fine place to stop.

The safest shared data is data nobody changes, which is one reason [functional programming](functional.md) works well here.

## With AI

This is the code to read most carefully. A race condition looks fine on the page and passes its tests, and AI will happily hand you one. Ask what happens if two requests arrive together, and look for anything that reads a value, waits and then writes it back. The best fix is often to let the database do the check and the change in one step.

You may also have several agents working at once. The same rule applies to them: give each one its own copy of the code, or they'll overwrite each other's work.

## Try it

Look for a loop that awaits one request at a time. Do the requests depend on each other? If not, run them together with a limit and measure the difference. There's more on the [concurrency](../concepts/key-concepts/concurrency.md) page.
