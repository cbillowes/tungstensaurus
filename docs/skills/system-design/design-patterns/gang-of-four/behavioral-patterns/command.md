---
description: Turn an action into an object you can store, queue and undo. Fill a basket, then change your mind.
cover: /img/patterns/command.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { command } from '@site/src/components/Patterns/behavioural';

# Command

Turn an action into an **object**, so you can keep it, send it somewhere, or undo it.

![A waitress holding up an order slip, with a silver cloche in the other hand](/img/patterns/command.webp)

## The idea

In a diner you don't shout at the cook. Your order goes on a slip of paper. The slip can wait in a queue, be handed to any cook, be checked later when you're arguing about the bill, or be torn up. Calling a function can't do any of that. It just happens, and it's gone.

## Example

```js
const addItem = (basket, item) => ({
  run: () => basket.push(item),
  undo: () => basket.pop(),
});

const basket = [];
const history = [];

function run(command) {
  command.run();
  history.push(command);
}

run(addItem(basket, 'teapot'));
run(addItem(basket, 'cup'));
history.pop().undo();

console.log(basket); // [ 'teapot' ]
```

The undo button only knows that commands have an `undo()`. It never learns what a teapot is.

<Demo {...command} />

## Good for

- Undo and redo
- Work that has to wait: job queues, retries, "send this at nine o'clock"
- A record of who did what
- One action with many buttons: a menu item, a toolbar icon and a keyboard shortcut

## Watch out for

- **Things you can't undo.** You can't un-send an email. The honest version is a new action that makes up for it, such as sending an apology.
- **Undoing out of order.** Undo works backwards, one step at a time. Undoing only the third of seven is a much harder problem.
- **Commands for everything.** If nobody needs to store, delay or undo it, call the function.

## With AI

When an AI agent wants to use a tool, it doesn't run anything itself. It writes a small message: this tool, with these arguments. Your code decides whether to run it. That's a command, and it's why you can show it to a person for approval, log it, or say no. If you build with agents, make as many of them undoable as you can.

## Try it

Think of a mistake your users make a lot. What would you need to have stored for "undo" to work?
