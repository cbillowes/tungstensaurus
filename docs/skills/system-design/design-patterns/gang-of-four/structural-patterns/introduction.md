---
sidebar_position: 1
description: Seven ways to fit things together. Four of them are wrappers that look alike, so here's how to tell them apart.
cover: /img/patterns/structural.webp
---

import Scenarios from '@site/src/components/Scenarios';

# Introduction

Structural patterns are about fitting pieces together, especially pieces that weren't made for each other.

![A builder steadying a tower of wooden blocks](/img/patterns/structural.webp)

These are the most useful family for everyday work, because most of the job is connecting things that already exist.

| Pattern | In one line | You'll meet it |
| --- | --- | --- |
| [Adapter](adapter.md) | Make one thing fit where another is expected | Often |
| [Decorator](decorator.md) | Add something extra, without changing what's inside | Often |
| [Facade](facade.md) | One simple door in front of something complicated | Often |
| [Proxy](proxy.md) | A stand-in that decides what gets through | Often |
| [Composite](composite.md) | Treat one thing and a group of things the same way | Often, in anything shaped like a tree |
| [Bridge](bridge.md) | Let two things vary without multiplying them | Sometimes |
| [Flyweight](flyweight.md) | Share what's the same between thousands of objects | Rarely |

## The four that look alike

Four of them wrap something else. In code they can look identical, and the difference is **why**:

| | Same interface as what it wraps? | It's there to |
| --- | --- | --- |
| **Adapter** | No, and that's the point | Translate |
| **Decorator** | Yes | Add behaviour, often in layers |
| **Proxy** | Yes | Control access: whether, when and how |
| **Facade** | No, it's a smaller one | Simplify a whole group of things |

## Which wrapper is it?

<Scenarios
  done="If you mixed up decorator and proxy, you’re in good company. Say what it’s for and nobody will mind."
  items={[
    {
      question: 'The new mapping library wants (lng, lat). All your code says (lat, lng).',
      options: [
        { answer: 'An adapter', senior: true, reply: 'Swap them in one place. Otherwise somebody will forget, and a customer’s parcel goes to the sea near Somalia.' },
        { answer: 'A facade', reply: 'The library isn’t complicated, it just speaks a different dialect. You need a translator.' },
        { answer: 'Search and replace', reply: 'In 140 files. Before lunch. Good luck.' },
      ],
    },
    {
      question: 'Sending an invoice means calling five services in the right order, and three teams get it wrong.',
      options: [
        { answer: 'A decorator', reply: 'That adds something to one thing. You want to hide five things.' },
        { answer: 'A facade', senior: true, reply: 'One sendInvoice(), written once by somebody who knows the order.' },
        { answer: 'Better documentation', reply: 'It would help! But a function gets read more often than a wiki.' },
      ],
    },
    {
      question: 'You want to load the big image only when somebody scrolls to it.',
      options: [
        { answer: 'A proxy', senior: true, reply: 'It stands in for the image and decides when the real one is needed. That’s about access, not extras.' },
        { answer: 'A flyweight', reply: 'That’s for sharing one image between many objects. This one has only one owner, and it’s in no hurry.' },
        { answer: 'An adapter', reply: 'Nothing needs translating. It’s the same image, later.' },
      ],
    },
  ]}
/>

## With AI

Wrappers are a tidy way to work with AI, because the old code stays as it is and the new code is small and easy to check. "Don't change `checkout`, write an adapter" is about as clear as an instruction gets.
