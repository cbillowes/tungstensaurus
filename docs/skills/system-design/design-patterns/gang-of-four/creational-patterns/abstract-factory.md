---
description: Make a whole set of things that belong together, without mixing them up. Then watch what one shortcut does.
cover: /img/patterns/abstract-factory.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { abstractFactory } from '@site/src/components/Patterns/creational';

# Abstract Factory

Make a **family of things that match**, without the rest of the code knowing which family it is.

![An interior decorator showing off a matching armchair, footstool and lamp](/img/patterns/abstract-factory.webp)

## The idea

You choose a style once, and everything that arrives is in that style. The person placing the furniture doesn't need to know about styles. They only need a chair, a footstool and a lamp.

## Example

Your app needs storage and a queue. On AWS they're cloud services. On your laptop they're a folder and an array.

```js
class S3Storage {}
class SqsQueue {}
class FolderStorage {}
class ArrayQueue {}

const aws = { storage: () => new S3Storage(), queue: () => new SqsQueue() };
const local = { storage: () => new FolderStorage(), queue: () => new ArrayQueue() };

// Only knows that there is storage and a queue
function createApp(services) {
  return { storage: services.storage(), queue: services.queue() };
}

console.log(createApp(local)); // { storage: FolderStorage {}, queue: ArrayQueue {} }
```

<Demo {...abstractFactory} />

## Good for

- Running the same app in different places: cloud, laptop, tests
- Themes and design systems, where a dark button next to a light menu looks like a mistake
- Supporting several databases or platforms, each with its own set of parts

## Watch out for

- **Adding a new kind of part.** A `cache()` has to be added to every family, including the ones that don't want it.
- **Having only one family.** Then it isn't a family, it's a detour.

## Not to be confused with

[Factory method](factory-method.md) makes **one** thing. An abstract factory makes a **matching set**, often using several factory methods.

## With AI

Asking AI for the `local` version of a set is a quick win. It's boring code with a clear shape to follow, and once you have it you (and the AI) can run the whole app without an internet connection or a bill.

## Try it

Which parts of your app have to change together when you move it somewhere else? That's your family.
