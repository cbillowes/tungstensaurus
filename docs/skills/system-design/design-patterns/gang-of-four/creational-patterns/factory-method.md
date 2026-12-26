---
description: The recipe stays the same, and one step decides what gets made. Order from two pizzerias and compare.
cover: /img/patterns/factory-method.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { factoryMethod } from '@site/src/components/Patterns/creational';

# Factory Method

Leave **one step** open for deciding what to make, and keep everything around it the same.

![A pizza chef holding a pizza on a wooden peel, very pleased with it](/img/patterns/factory-method.webp)

## The idea

Every pizzeria takes your order, makes a pizza, bakes it and slices it. Only the making is different. So write the process once, and let each place fill in `makePizza()`.

## Example

```js
class Pizzeria {
  order() {
    const pizza = this.makePizza(); // the factory method
    return `${pizza}, baked and sliced`;
  }
}

class NaplesPizzeria extends Pizzeria {
  makePizza() { return 'a thin one, with basil'; }
}

class ChicagoPizzeria extends Pizzeria {
  makePizza() { return 'a deep one, with a fork'; }
}

console.log(new NaplesPizzeria().order()); // a thin one, with basil, baked and sliced
```

<Demo {...factoryMethod} />

## The everyday version

When people say "factory" at work, they usually mean something simpler: a function that picks what to make.

```js
class CsvReader {}
class JsonReader {}

function createReader(filename) {
  if (filename.endsWith('.csv')) return new CsvReader();
  if (filename.endsWith('.json')) return new JsonReader();
  throw new Error(`Can't read ${filename}`);
}

console.log(createReader('orders.csv')); // CsvReader {}
```

It isn't in the book, and it's the one you'll use most. The choice lives in one place, and nobody else has to know that there was one.

## Good for

- Frameworks, where you supply one piece and the framework does the rest
- Keeping a messy "which one do I need?" decision out of the way

## Watch out for

- **Subclassing just to change one line.** Passing a function in is often lighter: `new Pizzeria(makeNaplesPizza)`.
- **Factories that only call `new`.** If there's no decision, there's no need for one.

## With AI

Say "a function that returns the right reader for a filename", not "a factory". The first gets you eight lines. The second may get you an `AbstractReaderFactoryProvider`, and a feeling that you've been here before.

## Try it

Search for the same `if (type === ...)` in more than one file. Could one function make that decision for all of them?
