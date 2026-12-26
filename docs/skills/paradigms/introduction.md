---
sidebar_position: 1
description: What a programming paradigm is, how the main ones differ and how to choose between them.
---

# Introduction

A programming paradigm is a way of thinking about a program: what it's made of, where the data lives and who is in charge of what happens next.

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

Some paradigms are about something else, such as reacting to events. Those pages bend the example to fit.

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

There are more, such as aspect-oriented and stack-based programming. [Choose a language](../../quest/choose-language.md#paradigms) has a quick tour.
