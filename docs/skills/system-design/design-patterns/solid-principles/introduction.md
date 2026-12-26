---
sidebar_position: 1
description: Five principles for code that's easier to change, in one line each, plus when to leave them alone.
cover: /img/patterns/solid.webp
---

import Scenarios from '@site/src/components/Scenarios';

# Introduction

SOLID is five principles for keeping code easy to change. Robert C. Martin collected them, and Michael Feathers noticed that they spelled something.

![A stonemason sitting proudly on a stack of stone blocks](/img/patterns/solid.webp)

| | Principle | In one line |
| --- | --- | --- |
| **S** | [Single Responsibility](srp.md) | Answer to one group of people |
| **O** | [Open/Closed](ocp.md) | Add new things without editing the old ones |
| **L** | [Liskov Substitution](lsp.md) | If it claims to be a duck, it had better quack |
| **I** | [Interface Segregation](isp.md) | Don't ask for more than you need |
| **D** | [Dependency Inversion](dip.md) | Let the important code set the terms |

They were written for classes, but the ideas fit functions, modules and whole services too. All five are really about the same question: **when something changes, how much else has to change with it?**

## They're advice, not law

Following all five everywhere gives you a hundred tiny files and a headache. They cost something, so spend them where change happens:

- **A script you'll run twice?** Skip them.
- **Code that changes every sprint?** This is what they're for.
- **Old, ugly code nobody has touched since 2019?** It works. Walk away slowly.

## Which one is it?

<Scenarios
  done="In a real review, describe the problem and leave the letter out. “This breaks when tax changes” beats “this violates SRP”."
  items={[
    {
      question: 'Every new country means editing the same 300-line switch statement.',
      options: [
        { answer: 'Open/Closed', senior: true, reply: 'Move each country into its own entry, so adding one doesn’t touch the others. It’s worth it because countries keep arriving.' },
        { answer: 'Liskov Substitution', reply: 'That one is about subclasses that break promises. Nobody has promised anything here, and that may be the problem.' },
        { answer: 'Interface Segregation', reply: 'That’s about asking for too much. This is about editing too much.' },
      ],
    },
    {
      question: 'You can’t test the order logic without a real email server.',
      options: [
        { answer: 'Single Responsibility', reply: 'Close. Splitting the class helps, but if the order code still creates the email client itself, you still need the server.' },
        { answer: 'Dependency Inversion', senior: true, reply: 'Let the order code say what it needs, and hand it something that fits. In a test, that’s a fake.' },
        { answer: 'Buy a real email server for the tests.', reply: 'And one day it will email 40,000 customers "asdf".' },
      ],
    },
    {
      question: 'ReadOnlyList extends List, and its add() throws an error.',
      options: [
        { answer: 'Liskov Substitution', senior: true, reply: 'It says it’s a List and doesn’t behave like one. Any code that takes a List now has a trap in it.' },
        { answer: 'Open/Closed', reply: 'It did extend without modifying! Unfortunately it extended the class in the wrong direction.' },
        { answer: 'It’s fine, the name says so.', reply: 'The code that receives it only sees "List". Nobody reads out the name.' },
      ],
    },
  ]}
/>

## With AI

Well-separated code matters more now, not less. An AI assistant works best when a change fits in a few small files with clear names, for the same reason you do. A 3,000-line class confuses both of you.

"Make this SOLID" is a poor prompt, though. You'll get every principle at once, applied with enthusiasm. Name the pain instead: "I can't test this without the database."

## Read more

- [SOLID Principles: Do You Really Understand Them?](https://www.youtube.com/watch?v=kF7rQmSRlq0), a short video
- [The SOLID principles explained in plain English](https://www.freecodecamp.org/news/solid-principles-explained-in-plain-english/) on freeCodeCamp
- [CUPID, for joyful coding](https://dannorth.net/cupid-for-joyful-coding/) by Dan North, who thinks we can do better
