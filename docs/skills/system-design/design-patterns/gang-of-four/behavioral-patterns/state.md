---
description: Let an object behave differently depending on where it is in its life. Try to cancel an order that's on a van.
cover: /img/patterns/state.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { state } from '@site/src/components/Patterns/behavioural';

# State

Let an object **change its behaviour when its situation changes**, without a pile of `if`s.

![A chameleon, half orange and half purple, looking surprised](/img/patterns/state.webp)

## The idea

An order can be a draft, paid, shipped or cancelled. "Cancel" means something different each time, and once it's on a van it means "no". Without a plan, every method starts by checking where it is. With this pattern, each state knows what's allowed and what comes next, and the object asks its current state.

## Example

```js
const states = {
  draft: { pay: 'paid', cancel: 'cancelled' },
  paid: { ship: 'shipped', cancel: 'cancelled' },
  shipped: {},
  cancelled: {},
};

class Order {
  state = 'draft';

  do(action) {
    const next = states[this.state][action];
    if (!next) throw new Error(`Can't ${action} when ${this.state}`);
    this.state = next;
  }
}

const order = new Order();
order.do('pay');
order.do('ship');
console.log(order.state); // shipped
```

The book uses a class for each state, and that's worth it when states have a lot of behaviour of their own. Often a table like this one is enough. It's called a **state machine**, and you can read all the rules in one look.

<Demo {...state} />

## Good for

- Orders, payments, bookings, documents that need approval
- Screens that are loading, empty, broken or fine
- Games, media players and anything with modes

## Watch out for

- **A handful of booleans.** `isPaid`, `isShipped` and `isCancelled` allow eight combinations, and most of them are nonsense. One `state` allows four.
- **Moves nobody planned.** What if the payment arrives after somebody cancelled? Draw the diagram and look for the missing arrows.
- **Two people at once.** One cancels while the other ships. Check the state again when you save.

## Not to be confused with

A [strategy](strategy.md) looks the same in code, but somebody picks it. A state changes because something happened.

## With AI

A table of states is one of the best things you can put in a prompt. It's short, it's exact, and there's no room for a creative interpretation. Ask AI which moves are missing, and to write a test for every combination, including the forbidden ones. It has far more patience for that than you do.

## Try it

Find an object with three or more booleans. List the combinations that make sense. That's your list of states.
