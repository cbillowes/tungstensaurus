---
sidebar_position: 2
description: Remember an answer so you don't have to work it out again. Ask for a price, change it and catch your cache telling a fib.
cover: /img/concepts/caching.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { shelf } from '@site/src/components/Concepts/everyday';

# Caching

Keep an answer nearby, so that you don't have to fetch it or work it out again.

![A hamster with enormous cheeks, holding one more biscuit](/img/concepts/caching.webp)

## The idea

A hamster doesn't walk to the shop for every seed. It keeps some in its cheeks. That's a cache: small, close and fast.

It works because people ask for the same things over and over. It goes wrong because things change, and the copy doesn't know. So every cache needs an answer to one question: **how wrong may it be, and for how long?**

<Demo {...shelf} />

## It's everywhere already

| Where | What it remembers |
| --- | --- |
| Your processor | The memory you just used |
| Your browser | Images, scripts and fonts |
| A **CDN** | Your files, in a building near your user |
| Your application | Answers from other services |
| A shared cache, such as Redis | Answers for all your servers |
| Your database | The pages it reads most |

So when something looks old, ask *which* cache. There's always another one.

## How to keep it honest

- **Let it expire.** Keep it for a minute, an hour or a day. It's simple, and it fixes itself. Start here.
- **Clear it when something changes.** You get fresher answers, if you remember every place that changes it.
- **Give each version its own name.** `app.3f9a1c.js` never changes, so it can be kept forever. New version, new name, no problem.

## Example

```js
const cache = new Map();

async function cached(key, seconds, load) {
  const hit = cache.get(key);
  if (hit && hit.expires > Date.now()) return hit.value;

  const value = await load();
  cache.set(key, { value, expires: Date.now() + seconds * 1000 });
  return value;
}

let trips = 0;
const price = async () => { trips += 1; return 3; };

await cached('coffee', 60, price);
await cached('coffee', 60, price);
console.log(trips); // 1
```

This is called **cache-aside**: look in the cache, and if it isn't there, get it and keep a copy. In real life, use a library that also limits the size. This one only grows, a bit like the hamster.

## Watch out for

- **Showing one person's page to another.** If the answer depends on who's asking, that has to be in the key. This one makes the news.
- **Caching a mistake.** If you save "not found" for a day, it's not found for a day.
- **Hiding a slow query.** It's still slow, and the first person each time finds out. Fix it first, then see if you need the cache.
- **Caching things that must be right.** Use the real balance before you take the money.

## With AI

"Add a cache" is a favourite suggestion, because it's nearly always a plausible one. Ask for the numbers first, and then ask what happens when the data changes. If the answer skips that part, so did the code.

Model providers use caching as well. If your prompts start with the same long instructions every time, many of them charge less for the repeated part. Put what never changes first, and what changes last.

## Try it

Open the network tab in your browser, reload a page and see what came from the cache. Then find out how long one of those files may stay there. Did somebody choose that?

Next, [caching at scale](../scalability/caching.md), where the cache is holding up the building.
