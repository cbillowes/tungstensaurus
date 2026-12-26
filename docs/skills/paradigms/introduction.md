---
sidebar_position: 1
description: The same small problem solved in different ways, so you can compare how each one thinks. Start here.
cover: /img/paradigms/introduction.webp
---

import Scenarios from '@site/src/components/Scenarios';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Introduction

A programming paradigm is a way of thinking about a program: what it's made of, where the data lives and who is in charge of what happens next.

![A hat maker wearing a wobbly stack of hats and holding out one more](/img/paradigms/introduction.webp)

Think of them as hats. You can own several, and wearing all of them at once looks odd.

It isn't the same as a language. Some languages push you towards one style, but most popular ones let you mix. You can write functional Java, procedural Python and object-oriented JavaScript, sometimes all before lunch.

## The same problem, several ways

These pages solve the same small problem, so you can compare the thinking and not just the syntax: **add up the orders that have been paid.**

```js
const orders = [
  { customer: 'Ada', total: 120, paid: true },
  { customer: 'Ben', total: 80, paid: true },
  { customer: 'Ada', total: 60, paid: false },
  { customer: 'Cleo', total: 200, paid: true },
];
// The answer is 400.
```

Try on a few:

<Tabs>
<TabItem value="procedural" label="Procedural">

```js
let sum = 0;
for (const order of orders) {
  if (order.paid) sum += order.total;
}
```

**Go through them one by one and keep a running total.** You're in charge of every step.

</TabItem>
<TabItem value="object-oriented" label="Object-oriented">

```js
const book = new OrderBook();
orders.forEach((order) => book.add(order));
book.sumPaid;
```

**Ask the thing that owns the orders.** It knows the rules, so you don't have to.

</TabItem>
<TabItem value="functional" label="Functional">

```js
orders.filter(isPaid).map(getTotal).reduce(add, 0);
```

**Pass the list through three small functions.** Nothing gets changed on the way.

</TabItem>
<TabItem value="declarative" label="Declarative">

```sql
SELECT SUM(total) FROM orders WHERE paid = TRUE;
```

**Say what you want.** The database works out how to get it.

</TabItem>
<TabItem value="logic" label="Logic">

```prolog
sum_paid(Sum) :-
    findall(Total, settled(_, Total), Totals),
    sum_list(Totals, Sum).
```

**Describe what counts as settled.** The computer finds everything that fits.

</TabItem>
</Tabs>

Event-driven and concurrent programming are about something else: *when* code runs. Their pages bend the example to fit.

## At a glance

| Paradigm | You think in terms of | Fits well when |
| --- | --- | --- |
| [Procedural](procedural.md) | Steps, in order | The job is a clear sequence |
| [Object-oriented](object-oriented.md) | Objects that look after their own data | Things have state and rules to protect |
| [Functional](functional.md) | Values passed through functions | You're transforming data |
| [Declarative](declarative.md) | The result you want | Something else can work out the steps |
| [Event-driven](event-driven.md) | Things that happen, and reactions | You can't predict what comes next |
| [Concurrent](concurrent.md) | Tasks that overlap | There's a lot of waiting, or a lot of work |
| [Logic](logic.md) | Facts and rules | You're searching for answers that satisfy conditions |

They overlap. Procedural and object-oriented code are usually both **imperative**, meaning you tell the computer how to change things step by step. Functional and logic programming lean **declarative**. Event-driven and concurrent describe how a program runs, so they combine with any of the others.

## How to choose

- **Start with the problem.** A price calculation is a transformation, so a function fits. A shopping basket has state and rules, so an object may fit better.
- **Look at the code around you.** A consistent codebase beats a clever file nobody else recognises.
- **Mix with purpose.** A common and useful split is to keep calculations in pure functions, and keep saving, sending and logging at the edges.

### Which hat would you wear?

<Scenarios
  done="Look at the problem first, then the code around it. Your favourite comes third."
  items={[
    {
      question: 'You need to work out the discount on an order. The rules are fiddly, and they change every month.',
      options: [
        { answer: 'A pure function: order in, discount out.', senior: true, reply: 'Nothing to set up, so you can test twenty awkward cases in a minute. Next month’s rules will be just as easy to check.' },
        { answer: 'A DiscountManager class that loads, calculates and saves.', reply: 'Now you need a database to find out whether 10% of 50 is 5.' },
        { answer: 'An event: "discount-needed".', reply: 'Somebody is waiting for the answer. Ask for it directly.' },
      ],
    },
    {
      question: 'When an order is paid, four teams want to know. More will follow.',
      options: [
        { answer: 'Call all four, one after another, in the checkout.', reply: 'It’s simple, and that counts. But if the fourth is slow, your customer waits, and team five needs you to change the checkout.' },
        { answer: 'Send one event, and let each team listen.', senior: true, reply: 'The checkout stops caring who’s interested. You’ll need a list of who listens, because the code no longer tells you.' },
        { answer: 'Have every team check the database each second.', reply: 'It works! It’s also four teams asking "are we there yet?" all day long.' },
      ],
    },
    {
      question: 'The codebase is object-oriented. AI hands you a lovely functional version of your change.',
      options: [
        { answer: 'Merge it. It’s better.', reply: 'It may be, on its own. The next person now has to learn two styles to fix one bug.' },
        { answer: 'Ask for a version that matches the code around it.', senior: true, reply: 'AI writes in whichever style you point it at. If the whole team wants to change styles, agree on that first, and then do it on purpose.' },
        { answer: 'Convert the rest of the codebase to match.', reply: 'That’s a brave thing to add to a Thursday afternoon pull request.' },
      ],
    },
  ]}
/>

## Does it matter if AI writes the code?

Yes, for two reasons. You still have to read it, and it's hard to spot a mistake in a style you don't understand. You also have to ask for what you want: "a pure function that takes the orders and returns the total" gets you something far easier to check than "calculate the total".

## Where to start

Read about the one you use every day first. You'll find out what it's called when you do it by accident. Then pick the one that looks strangest, because that's the one that will change how you think.

There are more, such as aspect-oriented and stack-based programming, but these are the ones you'll meet most often.
