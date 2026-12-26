---
sidebar_position: 1
description: Five ways to make objects when new isn't enough, and why it usually is.
cover: /img/patterns/creational.webp
---

import Scenarios from '@site/src/components/Scenarios';

# Introduction

Creational patterns are about making things: who decides what gets made, and who has to know the details.

![A potter shaping a clay vase at a wheel](/img/patterns/creational.webp)

Most of the time, `new Thing()` or a plain function is all you need. These help when making the thing has become a job of its own.

| Pattern | In one line | You'll meet it |
| --- | --- | --- |
| [Builder](builder.md) | Put it together step by step, and check it at the end | Often |
| [Factory Method](factory-method.md) | Let somebody else decide which one to make | Often |
| [Singleton](singleton.md) | There's only one, and everybody shares it | More often than you'd like |
| [Prototype](prototype.md) | Copy one that already exists | Sometimes |
| [Abstract Factory](abstract-factory.md) | Make a whole set of things that match | Sometimes |

If you only learn two, make them builder and factory method. Learn singleton as well, so that you know what you're being warned about.

## Which one would you use?

<Scenarios
  done="And if a constructor does the job, use the constructor. It’s a classic."
  items={[
    {
      question: 'Your constructor takes eleven arguments. Six of them are usually null.',
      options: [
        { answer: 'A builder, or an object with named options.', senior: true, reply: 'Either one gives each value a name. In JavaScript or Python, named options are usually enough.' },
        { answer: 'An abstract factory.', reply: 'That makes matching sets. You have one thing, and it’s hard to read.' },
        { answer: 'A comment explaining the order.', reply: 'Third null from the left. No, your other left.' },
      ],
    },
    {
      question: 'Several parts of the app need the database connection.',
      options: [
        { answer: 'Make it a singleton, so anyone can reach it.', reply: 'It works, until a test needs a different database. Then you find out that "anyone" really did reach it.' },
        { answer: 'Create one at the start, and pass it to whoever needs it.', senior: true, reply: 'There’s still only one, and you can see who uses it. One of something doesn’t have to mean global.' },
        { answer: 'Let each part make its own.', reply: 'The database will run out of connections and patience, in that order.' },
      ],
    },
  ]}
/>

## With AI

"Use a factory" means at least three different things, so say which one you want: a function that picks a class, a method that subclasses override, or an object that makes a matching set. Otherwise you'll get whichever was most popular in the training data, with an interface on top.
