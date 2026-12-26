---
title: Concurrent
sidebar_position: 7
description: Concurrent and parallel programming explained with an example, including race conditions, deadlocks and how to choose an approach.
---

# Concurrent programming

Deal with several things that overlap in time, without them tripping over each other.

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

## Watch out for

- **Race conditions.** Two tasks read a balance of 100, both take off 80 and both succeed. The result depends on timing, so it'll work on your machine. This can happen with a single thread too, if there's an `await` between the read and the write.
- **Deadlocks.** Two tasks each hold what the other one needs. Always taking locks in the same order prevents a common kind.
- **Too much at once.** Unlimited tasks can exhaust memory, connections or the service you're calling.
- **Adding it too early.** Measure first. Simple code that's fast enough is a fine place to stop.

The safest shared data is data nobody changes, which is one reason [functional programming](functional.md) works well here.

## Try it

Look for a loop that awaits one request at a time. Do the requests depend on each other? If not, run them together with a limit and measure the difference. There's more on the [concurrency](../concepts/key-concepts/concurrency.md) page.
