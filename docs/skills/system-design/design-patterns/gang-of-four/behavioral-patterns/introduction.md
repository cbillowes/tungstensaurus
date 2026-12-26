---
sidebar_position: 1
description: Eleven ways for objects to share work and talk to each other. Learn three well, and recognise the rest.
cover: /img/patterns/behavioral.webp
---

import Scenarios from '@site/src/components/Scenarios';

# Introduction

Behavioural patterns are about who does what, and who tells whom.

![A dance teacher in the middle of a step, with one arm in the air](/img/patterns/behavioral.webp)

Think of choreography. Everybody can dance, and the question is how they manage it together without anyone losing an eye.

| Pattern | In one line | You'll meet it |
| --- | --- | --- |
| [Strategy](strategy.md) | Swap one way of doing something for another | Often |
| [Observer](observer.md) | Tell everyone who's interested that something happened | Often |
| [Iterator](iterator.md) | Go through things one at a time | Daily, built into your language |
| [Chain of Responsibility](chain-of-responsibility.md) | Pass it along until somebody deals with it | Often, as middleware |
| [State](state.md) | Behave differently depending on where you are | Often |
| [Command](command.md) | Turn an action into a thing you can keep | Sometimes |
| [Template Method](template-method.md) | Same recipe, with one step to fill in | Sometimes, in frameworks |
| [Mediator](mediator.md) | Everybody talks to one coordinator | Sometimes |
| [Memento](memento.md) | Take a snapshot, so you can go back | Sometimes |
| [Interpreter](interpreter.md) | Give a small language its own meaning | Rarely |
| [Visitor](visitor.md) | Add new jobs to a structure that doesn't change | Rarely |

Get to know strategy, observer and state first. The others can wait until you bump into them.

## Easy to mix up

- **Strategy and state** look the same in code. With a strategy, *you* choose how it's done. With state, the object changes by itself as things happen.
- **Observer and mediator** both keep objects apart. An observer announces and doesn't care who listens. A mediator knows everybody and makes decisions.
- **Command and memento** both give you undo. A command knows how to reverse one step. A memento remembers how everything looked before.
- **Strategy and template method** both change part of a process. A strategy is passed in. A template method is filled in by a subclass.

## Which one would you use?

<Scenarios
  done="Notice that every answer started with a sentence about the problem. That sentence is the useful part."
  items={[
    {
      question: 'Orders can be draft, paid, shipped or returned. Every method starts with the same five ifs.',
      options: [
        { answer: 'State', senior: true, reply: 'Each state gets to say what’s allowed. Even a simple table of allowed moves beats five ifs in nine places.' },
        { answer: 'Strategy', reply: 'Nobody is choosing how an order should behave. It depends on what has happened to it.' },
        { answer: 'A sixth if', reply: 'It’ll fit. They always fit. That’s how there got to be five.' },
      ],
    },
    {
      question: 'Customers can sort by price, rating or "most purple". More are coming.',
      options: [
        { answer: 'Visitor', reply: 'That’s for doing new jobs on a fixed structure. You only need to swap one small function.' },
        { answer: 'Strategy', senior: true, reply: 'Each way to sort is a function. In most languages, that’s the entire pattern: list.sort(byPurple).' },
        { answer: 'Mediator', reply: 'Price and purple don’t need help talking to each other.' },
      ],
    },
    {
      question: 'Ticking "gift" shows a message box, hides the invoice option and changes the button. Each field updates three others.',
      options: [
        { answer: 'Mediator', senior: true, reply: 'Let the fields tell the form what happened, and let the form decide. One place to read, and one place to fix.' },
        { answer: 'Let every field know every other field', reply: 'That’s what you have. Four fields are fine. Nine fields are a soap opera.' },
        { answer: 'Memento', reply: 'You’d be able to go back to before the mess, which is tempting.' },
      ],
    },
  ]}
/>

## With AI

These patterns decide **what happens in which order**, and that's hard to see when you read code one file at a time. It's hard for AI as well. Ask it to trace one real event from start to finish and list everything that runs. If the answer surprises you, one of you has found a bug.
