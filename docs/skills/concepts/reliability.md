---
title: Resilience
sidebar_position: 6
description: How to have a bad day without everyone noticing. Break a service, trip the circuit breaker and watch it recover.
cover: /img/concepts/resilience.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { breaker } from '@site/src/components/Concepts/everyday';

# Resilience

Something next to you breaks, and you carry on.

![A lighthouse keeper in a storm, calmly holding a glowing lantern in one hand and a mug of tea in the other](/img/concepts/resilience.webp)

## The idea

You can't stop other systems from failing. You can decide how much of it becomes your problem.

What usually takes you down isn't an error. It's **waiting**. A service gets slow, your requests pile up behind it, and soon nobody can do anything, including the people who didn't need that service at all.

A **circuit breaker** stops the waiting. It works like the one in your house: too much trouble, and it opens.

<Demo {...breaker} />

## Words that sound the same

| Word | The question |
| --- | --- |
| **Reliable** | Does it do the right thing, time after time? |
| **Available** | Does it answer at all? |
| **Resilient** | Does it keep going when something breaks, and recover? |
| **Durable** | Is what you saved still there tomorrow? |

A clock that has stopped is always available. That's not enough.

## Plan B, C and D

When a part is missing, work down this list:

1. **Show an older answer.** Yesterday's exchange rate, and say that it's yesterday's.
2. **Show something simpler.** Bestsellers instead of personal recommendations.
3. **Accept it now and do it later.** "We've got your order" is true, even if the email has to wait.
4. **Leave it out.** An empty space is better than an empty page.
5. **Say so, kindly.** What's broken, what still works, and whether they have to do anything.

## Example

```js
async function withPlanB(work, planB, ms = 500) {
  const tooSlow = new Promise((_, reject) => {
    setTimeout(() => reject(new Error('Too slow')), ms);
  });
  return Promise.race([work(), tooSlow]).catch(() => planB);
}

const never = () => new Promise(() => {}); // a service having a bad day

console.log(await withPlanB(never, ['bestsellers'])); // ['bestsellers']
```

## Watch out for

- **A plan B that's never been used.** It'll fail as well, and now you've got two problems.
- **Failing in silence.** If plan B runs for three weeks, somebody should know.
- **Everything's essential.** If your shop can't open without the weather widget, look at that first.
- **Fixing it with retries.** They help with hiccups. If a service is really struggling, they're one more push.

## With AI

A model can fail, be slow or be wrong with a smile. The first two need the same care as any other service. For the third, check the answer before you use it, and have a plan B that doesn't involve a model.

It's also a fine partner for bad ideas. Describe your system and ask, "What are ten ways this could fail that I haven't mentioned?" Three will be nonsense, and one will keep you up at night.

## Try it

Pick a service that you depend on and block it on your own machine. Open the page, look at the clock and wait. That's what your users do.

The [reliability](../system-design/fundamentals/reliability.md) page has the rest of the toolbox, and the sums.
