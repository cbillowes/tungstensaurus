---
description: Tell everyone who's interested that something happened. Then forget to unsubscribe, and count the pings.
cover: /img/patterns/observer.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { observer } from '@site/src/components/Patterns/behavioural';

# Observer

When something changes, **tell everyone who signed up**, without knowing who they are.

![Three meerkats staring in the same direction, one of them with binoculars](/img/patterns/observer.webp)

## The idea

You could check for a new episode of your favourite podcast every ten minutes. Or you could subscribe, and get on with your life. The podcast doesn't need to know what you do with it. It only keeps a list, and goes through it when there's news.

## Example

```js
function createChat() {
  const subscribers = new Set();
  return {
    subscribe(listener) {
      subscribers.add(listener);
      return () => subscribers.delete(listener); // call this to stop
    },
    send(message) {
      subscribers.forEach((listener) => listener(message));
    },
  };
}

const chat = createChat();
const unsubscribe = chat.subscribe((message) => console.log(`ping! ${message}`));

chat.send('hello'); // ping! hello
unsubscribe();
chat.send('anyone?'); // nothing happens
```

Look at what `subscribe` returns: a way to stop. Leaving that out is the most common mistake with this pattern, and you can make it here for free:

<Demo {...observer} />

## Good for

- Screens that have to follow the data
- One event that several parts care about
- Adding a new reaction without changing the thing that caused it

## Watch out for

- **Forgetting to unsubscribe.** You just saw why.
- **Loops.** A changes B, B changes C, and C changes A. Your laptop gets warm.
- **One bad listener.** If the second of five throws an error, do the other three still hear the news?
- **"Who does this?"** The sender doesn't know who's listening, and that includes you, at midnight, with a debugger.

## Where you'll meet it

`addEventListener`, React, Vue, RxJS, webhooks and every newsletter you never signed up for. When it happens between systems instead of objects, it's usually called publish-subscribe. The [event-driven](../../../../paradigms/event-driven.md) page has more.

## With AI

When AI adds a subscription, look for the matching clean-up. In React, that's the function returned from `useEffect`. It's easy to leave out, everything works in the demo, and the bug only shows after the tenth time somebody opens the page. That's usually the customer.

## Try it

Search your code for `addEventListener`, `subscribe` or `setInterval`. Does each one have a partner that undoes it?
