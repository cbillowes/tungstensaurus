---
title: Caching at scale
sidebar_position: 5
description: When the cache stops being a nice extra and starts holding up the building. See what 1% does, then restart it.
cover: /img/concepts/caching-at-scale.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { hitRate } from '@site/src/components/Concepts/scale';

# Caching at scale

A cache in front of a cache in front of a database, and what happens when one of them is empty.

![Four nesting dolls from large to tiny, and the tiniest is glowing and waving](/img/concepts/caching-at-scale.webp)

## The idea

[Caching](../key-concepts/caching.md) starts as a way to make things faster. As you grow, something changes quietly: the database can't cope without it any more. Nobody decided that. It just happened, one successful month at a time.

<Demo {...hitRate} />

So look at how many requests **miss**. They're the ones that reach the database.

## Layers

Like the dolls, caches go inside each other. Answer as early as you can:

| Layer | Good for | Not for |
| --- | --- | --- |
| **Browser** | Files with a version in their name | Anything you may need to take back |
| **CDN** | Pages and pictures that are the same for everyone | Personal pages, unless you're very careful |
| **In your application** | Small things you need constantly, such as settings | Things that all your servers have to agree on |
| **Shared cache** | Sessions, results, anything all servers need | Your only copy of anything |

## Four ways it hurts

**The stampede.** A popular entry expires, and a thousand requests go to the database together. Let one of them fetch it while the others wait, or serve the old one for a moment longer.

**Everything expires at once.** You filled the cache at 9:00 with an hour on the clock, so at 10:00 it's empty. Add a little randomness:

```js
const HOUR = 3600;
const lifetime = () => HOUR + Math.floor(Math.random() * 600); // up to 10 minutes extra
```

**One very popular key.** A celebrity joins, and one cache server gets everyone. Keep a copy of the hottest keys in the application itself, for a few seconds.

**The cold start.** After a restart, it's empty. Let traffic back in slowly, or fill the most popular entries first.

## Watch out for

- **Not knowing what happens without it.** Turn it off on a test system. If everything falls over, you now have two databases to look after.
- **One big cache for everything.** The report that runs at night pushes out everything people need in the morning.
- **Different answers on different servers.** If each has its own copy, refreshing the page shows the old price, the new one, then the old one again. It's very confusing, and hard to report.

## With AI

You can cache answers from a model, and it saves real money. Exact matches are safe if the answer doesn't depend on who's asking. Matching questions that are *similar* is riskier: "Can I cancel?" and "Can't I cancel?" look nearly the same to a computer.

## Try it

Look up the hit rate of your most important cache. Then work out how many requests would reach the database if it were empty, and ask someone whether that would be all right. Watch their face.
