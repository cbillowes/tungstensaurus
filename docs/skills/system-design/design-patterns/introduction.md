---
title: Patterns and principles
sidebar_label: Introduction
sidebar_position: 1
description: What patterns and principles are for, the handful everyone quotes in code reviews, and the ones beyond the famous book. Start here.
cover: /img/patterns/introduction.webp
---

import Scenarios from '@site/src/components/Scenarios';

# Patterns and principles

**Principles** are advice about what good code tends to look like. **Patterns** are names for arrangements of code that people kept inventing, over and over, to solve the same problems.

![A tailor holding up a paper sewing pattern for a jacket](/img/patterns/introduction.webp)

Like a sewing pattern, a design pattern isn't the jacket. You still choose the cloth, take the measurements and prick your own fingers.

The best thing about them is the vocabulary. "Put an adapter around it" saves a ten-minute explanation, provided the other person knows what an adapter is. That's most of the reason to learn these.

## Principles you'll hear in code reviews

| They say | They mean | Overdone, it becomes |
| --- | --- | --- |
| **KISS**, keep it simple | Pick the solution that's easiest to follow | An excuse for one very long function |
| **DRY**, don't repeat yourself | Each piece of *knowledge* should live in one place | Unrelated code glued together because it looked similar |
| **YAGNI**, you aren't gonna need it | Don't build for a future you've imagined | Refusing to think about next month |
| **Composition over inheritance** | Build things out of parts, not family trees | Forty parts to make a toaster |
| **Law of Demeter** | Talk to your neighbours, not to your neighbours' neighbours' wallets | A wrapper around every property |
| **Least astonishment** | `getUser()` shouldn't delete anything | There's no such thing as too little surprise |
| **Fail fast** | Complain early and loudly, close to the mistake | Crashing the shop over a missing avatar |
| **One level of abstraction** | Don't mix the plan and the plumbing in one function | A function for every line |

Then there's **conservation of complexity**: some problems are simply hard, and you can only choose where the hard part lives. If your code looks beautifully simple, check who's holding the mess.

The five called [SOLID](solid-principles/introduction.md) have pages of their own.

## Patterns, and where to find them

The famous ones come from a 1994 book by [the Gang of Four](gang-of-four/introduction.md). They're about classes and objects. Other parts of the job have their own:

| When you're working on | You'll run into |
| --- | --- |
| **The shape of an application** | Model-view-controller, layers, hexagonal architecture |
| **Data** | Repository, data mapper, unit of work |
| **Messages between systems** | Publish-subscribe, queue, outbox, event sourcing |
| **Things failing** | Retry, timeout, circuit breaker, bulkhead |
| **Many things at once** | Producer-consumer, thread pool, read-write lock |
| **Applications that use AI** | Retrieval, tool use, evaluator-optimiser, human in the loop |

## Try some

<Scenarios
  done="Name the problem before you name the pattern. If you can’t name the problem, you’re done early."
  items={[
    {
      question: 'Two functions have the same five lines. One works out staff discounts, the other works out late fees.',
      options: [
        { answer: 'Merge them. DRY!', reply: 'They look the same today. Next month the late fee changes, and so does everybody’s staff discount.' },
        { answer: 'Leave them. They’ll change for different reasons.', senior: true, reply: 'DRY is about repeating knowledge, not letters. These are two facts that happen to look alike.' },
        { answer: 'Write a FinancialAdjustmentStrategyFactory.', reply: 'Five lines went in. Nobody knows what came out.' },
      ],
    },
    {
      question: 'A teammate’s pull request uses a pattern you’ve never heard of.',
      options: [
        { answer: 'Approve it. They clearly know more than you.', reply: 'If you can’t follow it, the next person can’t either, and the next person may be on call.' },
        { answer: 'Ask which problem it solves here.', senior: true, reply: 'Either you learn something or they do. Both are good uses of a comment.' },
        { answer: 'Ask for something simpler.', reply: 'Maybe! But find out what it’s for first. It might be the simple version.' },
      ],
    },
  ]}
/>

## With AI

AI has read every pattern tutorial ever written, and it would love to show you. Ask for a small feature and you may get an interface, a factory and a registry, all spotless, for something that needed an `if`.

It's just as good at the opposite. Patterns make short, precise instructions ("use a strategy for the pricing rules"), and it can tell you which pattern you're looking at in unfamiliar code. The judgement about whether you need one stays with you, and it's turning into a bigger part of the job.

## Where to start

Read [Single Responsibility](solid-principles/srp.md), then [Strategy](gang-of-four/behavioral-patterns/strategy.md), [Adapter](gang-of-four/structural-patterns/adapter.md) and [Observer](gang-of-four/behavioral-patterns/observer.md). You'll use those four all the time. After that, learn [when not to use a pattern](../../../senior/architecture/when-not-to-use-a-pattern.md).

## Read more

- [Refactoring.Guru](https://refactoring.guru/design-patterns), with pictures and examples in many languages
- [Patterns of Enterprise Application Architecture](https://martinfowler.com/eaaCatalog/) by Martin Fowler, for data and layers
- [Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents) by Anthropic, for the AI ones
