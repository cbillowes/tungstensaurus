---
sidebar_position: 1
description: 23 famous patterns from 1994, which ones you'll really meet, and a way to find one by the problem you have.
cover: /img/patterns/gang-of-four.webp
---

import Finder from '@site/src/components/Patterns/Finder';

# Introduction

In 1994, Erich Gamma, Richard Helm, Ralph Johnson and John Vlissides published *Design Patterns: Elements of Reusable Object-Oriented Software*. The title was a mouthful, so everyone called them the **Gang of Four**.

![Four raccoons in leather jackets, one of them holding a thick old book](/img/patterns/gang-of-four.webp)

They didn't invent the 23 patterns. They noticed them, in code that already worked, and gave them names.

## The three families

- **[Creational](creational-patterns/introduction.md):** how things get made
- **[Structural](structural-patterns/introduction.md):** how things fit together
- **[Behavioural](behavioral-patterns/introduction.md):** how things talk to each other

## What's your problem?

Start with the problem, because that's how it works on a Tuesday afternoon. Nobody has ever been asked to "add a flyweight".

<Finder />

## Are they still worth learning?

Yes, though not all of them, and not all in the same way.

- **Some disappeared into the languages.** Iterator is a `for` loop now. Strategy is often just a function you pass along.
- **Some are everywhere.** Adapter, decorator, facade, observer and proxy turn up in nearly every codebase, usually without a name tag.
- **Some are rare.** You could have a fine career without writing a visitor. It still helps to recognise one when it's walking towards you.

So learn to **recognise** all 23, and get comfortable **using** about eight. The introduction to each family tells you which.

## With AI

You don't have to memorise the class diagrams any more, because AI can produce any of these in seconds. What it can't tell is whether your team will be glad about it in a year. Use the names to be precise ("wrap this in an adapter, keep the interface as it is"), and ask for the version that suits your language. Many of the examples it learned from are Java from 2004.

## Read more

- [Refactoring.Guru's catalogue](https://refactoring.guru/design-patterns/catalog), the friendliest reference there is
- [Design Patterns for Humans](https://roadmap.sh/guides/design-patterns-for-humans) on roadmap.sh
- [5 design patterns that are actually used by developers](https://www.youtube.com/watch?v=YMAwgRwjEOQ), a short video
- The book itself. It's drier than this page, but it's honest about the downsides of every pattern.
