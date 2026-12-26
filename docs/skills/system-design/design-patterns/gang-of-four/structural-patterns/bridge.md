---
description: When two things vary, keep them apart so you add classes instead of multiplying them. Count them for yourself.
cover: /img/patterns/bridge.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { bridge } from '@site/src/components/Patterns/structural';

# Bridge

When something varies in **two directions**, split it in two and connect the halves.

![A friendly troll standing on a small stone bridge with open arms](/img/patterns/bridge.webp)

## The idea

You have reminders and alarms. You send them by email, text or chat. With a class for each combination you get `EmailReminder`, `TextReminder`, `ChatReminder`, `EmailAlarm`... and then somebody asks for push notifications.

Instead, keep a list of **kinds** and a list of **channels**, and let a kind hold on to a channel. That connection is the bridge.

## Example

```js
// One side: how it's sent
const email = { send: (text) => `email: ${text}` };
const chat = { send: (text) => `chat: ${text}` };

// The other side: what it is
class Reminder {
  constructor(channel) { this.channel = channel; }
  notify(what) { return this.channel.send(`Don't forget: ${what}`); }
}

class Alarm {
  constructor(channel) { this.channel = channel; }
  notify(what) { return this.channel.send(`${what.toUpperCase()}!!!`); }
}

console.log(new Alarm(chat).notify('the oven')); // chat: THE OVEN!!!
```

<Demo {...bridge} />

## Good for

- Class names made of two ideas, such as `PdfInvoice`, `HtmlInvoice` and `PdfReceipt`
- Two parts that change at different speeds, or belong to different teams
- Drivers: one way of talking to a database, and many databases

## Watch out for

- **Building it before there are two directions.** One kind and three channels is a [strategy](../behavioral-patterns/strategy.md), and it's simpler.
- **Combinations that don't make sense.** An alarm by post, perhaps. Decide what happens.

## Not to be confused with

An [adapter](adapter.md) joins two things **after** they turn out not to fit. A bridge is planned, so that they always do.

## With AI

AI is happy to generate all 48 combinations, and it never gets bored, so you no longer have the early warning of being annoyed by typing. Watch for names that repeat in a pattern. If a request ends in "...and the same for all the others", stop and look for the two lists.

## Try it

Look for classes whose names share a beginning and an ending. Write down the two lists. Is the table full?
