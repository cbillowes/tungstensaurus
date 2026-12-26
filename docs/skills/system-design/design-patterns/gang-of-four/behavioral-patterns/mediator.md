---
description: Let everybody talk to one coordinator instead of to each other. You're the control tower, and three planes want to land.
cover: /img/patterns/mediator.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { mediator } from '@site/src/components/Patterns/behavioural';

# Mediator

When lots of objects need to coordinate, let them all **talk to one coordinator** instead of to each other.

![A ground marshaller with glowing wands and three small planes looking up at her](/img/patterns/mediator.webp)

## The idea

Planes don't call each other to agree on who lands first. They all call the tower. Five planes that talk to each other need ten connections, and twenty need 190. With a tower, twenty planes need twenty, and only one place knows the rules.

## Example

```js
class Tower {
  #runway = null;
  #waiting = [];

  askToLand(plane) {
    if (this.#runway) {
      this.#waiting.push(plane);
      return `${plane}, please wait`;
    }
    this.#runway = plane;
    return `${plane}, go ahead`;
  }

  runwayClear() {
    this.#runway = this.#waiting.shift() ?? null;
    return this.#runway ? `${this.#runway}, go ahead` : 'Quiet, isn’t it?';
  }
}

const tower = new Tower();
console.log(tower.askToLand('Red')); // Red, go ahead
console.log(tower.askToLand('Blue')); // Blue, please wait
console.log(tower.runwayClear()); // Blue, go ahead
```

<Demo {...mediator} />

## Good for

- Forms where one field affects three others
- Chat rooms, games and anything with turns
- Processes that involve several services, where somebody has to keep an overview

## Watch out for

- **The coordinator that knows too much.** All the complexity you removed went somewhere, and it's here now. If it gets big, split it by topic.
- **One place that can fail.** If the tower goes quiet, so does the airport.
- **Two objects that only talk to each other.** Let them. They're getting along fine.

## Not to be confused with

An [observer](observer.md) announces something and moves on. A mediator listens, decides and tells others what to do.

## With AI

If you have several AI agents working together, one of them (or, better, some ordinary code) usually acts as the tower: it hands out work, collects results and decides what's next. Agents that all chat with each other freely are entertaining, slow, and surprisingly good at agreeing on something wrong.

## Try it

Draw one of your more complicated screens, with an arrow whenever one part changes another. If it looks like a plate of spaghetti, put a tower in the middle.
