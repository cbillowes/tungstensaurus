---
description: Put something complicated together step by step, and check it once at the end. Includes a sandwich.
cover: /img/patterns/builder.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { builder } from '@site/src/components/Patterns/creational';

# Builder

Put a complicated object together **step by step**, and only hand it over when it's finished.

![A boy placing the last slice of bread on an absurdly tall sandwich](/img/patterns/builder.webp)

## The idea

At a deli you don't shout all eleven ingredients in a fixed order, with "nothing" for the ones you don't want. You say what you'd like, one thing at a time, and get a sandwich at the end.

## Example

```js
class SandwichBuilder {
  #bread = null;
  #fillings = [];

  bread(type) {
    this.#bread = type;
    return this; // so that calls can be chained
  }

  add(filling) {
    this.#fillings.push(filling);
    return this;
  }

  build() {
    if (!this.#bread) throw new Error('A sandwich needs bread');
    return { bread: this.#bread, fillings: [...this.#fillings] };
  }
}

const lunch = new SandwichBuilder().bread('rye').add('cheese').build();
console.log(lunch); // { bread: 'rye', fillings: [ 'cheese' ] }
```

<Demo {...builder} />

## Good for

- Objects with many optional parts
- Rules that involve several parts at once, checked in one place
- Things you put together bit by bit: database queries, HTTP requests, documents
- Test data. `anOrder().paid().build()` reads better than thirty lines of JSON.

## Watch out for

- **Languages with named arguments.** `makeSandwich({ bread: 'rye', cheese: true })` often does the job with no builder at all.
- **Reusing a builder.** Leftovers from the last sandwich may still be in there.
- **Builders for small things.** Two fields don't need a construction crew.

## Where you'll meet it

Query builders such as Knex, `StringBuilder` in Java and C#, and most test data libraries.

## With AI

Test data builders are a good thing to have AI write, and then a good thing for AI to use. Generated tests get much shorter when `anOrder().paid()` exists, and you can see at a glance what each test is about. Mention the builder in your instructions, or you'll get the thirty lines of JSON.

## Try it

Find the longest constructor call in your tests. How would you like to be able to write it?
