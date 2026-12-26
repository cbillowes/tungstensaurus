---
description: A stand-in that looks like the real thing and decides what gets through. Ask one about the weather, twice.
cover: /img/patterns/proxy.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { proxy } from '@site/src/components/Patterns/structural';

# Proxy

A stand-in that looks just like the real thing, and **decides whether, when and how** you get to it.

![A very polite bear in a suit, working as a doorman with a clipboard](/img/patterns/proxy.webp)

## The idea

You want to go in. The bear isn't the club, but you have to go through him, and he may have questions. From the outside there's still only one door.

Different bears have different jobs:

- **Caching:** "You asked me that a minute ago, it's still sunny."
- **Protection:** "Your name's not on the list."
- **Lazy loading:** "I'll wake it up when you really need it."
- **Remote:** "It's in another country. I'll call them for you."

## Example

```js
const service = {
  weather: (city) => {
    console.log(`asking the service about ${city}`);
    return city === 'Oslo' ? 'snow' : 'sun';
  },
};

function cached(real) {
  const answers = new Map();
  return {
    weather(city) {
      if (!answers.has(city)) answers.set(city, real.weather(city));
      return answers.get(city);
    },
  };
}

const proxy = cached(service);
proxy.weather('Oslo'); // asks the service
proxy.weather('Oslo'); // remembers
```

<Demo {...proxy} />

## Good for

- Slow, expensive or far-away things
- Checks that nobody should be able to forget
- Seeing who uses what, without changing the thing itself

## Watch out for

- **Old answers.** A cache without an expiry date will report snow in July. Decide how old is too old.
- **Hidden cost.** `user.orders` looks free. If a proxy quietly runs a query each time, a loop becomes a hundred queries.
- **The wrong person's answer.** Cache per user when the answer depends on the user. People feel strongly about seeing each other's invoices.

## Where you'll meet it

Lazy loading in database libraries, reverse proxies such as nginx, content delivery networks, and JavaScript's built-in `Proxy`, which is how Vue notices your changes.

## With AI

Calls to AI models are slow, and you pay for each one, so they're often behind a proxy that does the caching, spending limits and logging. The same goes for agents: put a doorman between the agent and anything it could break. When AI writes a cache for you, ask it one thing: when does this expire?

## Try it

Which slow call in your app gets the same question again and again? How long would the old answer stay good enough?
