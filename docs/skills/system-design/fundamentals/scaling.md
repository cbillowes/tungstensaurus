---
description: What to do when more people turn up. Work out how many servers you need, find what gives way first and try the cheap fixes before the clever ones.
cover: /img/system-design/scaling.webp
---

import Capacity from '@site/src/components/SystemDesign/Capacity';
import Scenarios from '@site/src/components/Scenarios';
import { Check, Checklist } from '@site/src/components/SelfCheck';

# Scaling

Scaling means handling more: more people, more data, more requests. It's a lovely problem to have, and most systems don't have it yet.

So before you rebuild everything for a million users, find out how many you've got.

![A strongman straining to lift a heavy server, while three tiny robots lift an identical one together](/img/system-design/scaling.webp)

## Do the sums

A day has 86,400 seconds, which makes big numbers look small rather quickly:

<Capacity />

Surprised? Most people are. Modern servers are fast, and Stack Overflow famously served the world's programmers from [a handful of its own](https://nickcraver.com/blog/2016/02/17/stack-overflow-the-architecture-2016-edition/).

Two warnings. "What one server can handle" is a number you **measure**, not one you hope for. A tool such as [k6](https://k6.io/) will help. And your average is a comfort blanket: it's the peak that breaks things.

## Bigger or more?

There are two ways to add power. In the picture above, they're the strongman and the robots.

| | Bigger (vertical, or up) | More (horizontal, or out) |
| --- | --- | --- |
| **What you do** | Move to a larger machine | Add more machines and [share the work](load-balancing.md) |
| **Good** | Nothing in your code changes | You can keep going, and lose one without a drama |
| **Bad** | There's a largest one, and it's pricey. Still one thing to break | Your application has to cope with being several |
| **Often right for** | Databases | Applications |

Bigger isn't cheating. An hour of moving to a larger database can save you months of being clever.

More only works if your servers are **stateless**: they keep nothing that the next request needs. Then any copy can answer anybody, and [autoscaling](../../concepts/autoscaling.md) can add and remove them while you're at lunch.

## Climb the ladder

Something is always the slowest part. Find it, fix it, and something else gets the honour. Start at the top, and stop as soon as it's fast enough:

1. **Measure.** Find out what's slow before you fix anything. Your guess is probably wrong, and so is mine.
2. **Do less.** Add the missing [index](https://use-the-index-luke.com/), fix the query inside a loop, stop sending 4 MB of data to show a name.
3. **Remember the answer.** [Cache](../../concepts/key-concepts/caching.md) what's read often and changes rarely. Then decide how old it may get.
4. **Do it later.** If nobody's waiting for it, put it in a queue.
5. **Get a bigger machine.** It's boring and it works.
6. **Add more machines.** Applications first, because they're the easy ones.
7. **Copy the database for reading.** Copies run a little behind, so someone will save their name and see the old one.
8. **Split the data.** Known as sharding or partitioning. It works, and every query, report and migration gets harder for good.

Most teams never need step 8. If you do, read how [Figma](https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/) went about it, and notice how much they tried first.

## What would you do?

<Scenarios
  done="Measure, do less work, then add machines. In that order, your budget will thank you."
  items={[
    {
      question: 'The site is slow at lunchtime. Your manager says, "Just add servers."',
      options: [
        { answer: 'Double them. It’s quick.', reply: 'If the database is the slow part, you’ve just sent twice as many servers to shout at it.' },
        { answer: 'Look at where the time goes, then decide.', senior: true, reply: 'Ten minutes with a trace might show one query doing all the damage. If it really is the servers, then add some, happily.' },
        { answer: 'Suggest a rewrite in a faster language.', reply: 'See you in a year. Lunch will still be slow, because it’s still waiting for the database.' },
      ],
    },
    {
      question: 'Marketing will email two million people tomorrow at noon. All of them get the same link.',
      options: [
        { answer: 'Rely on autoscaling. It’s what it’s for.', reply: 'New servers take a minute or more to start. The crowd arrives in seconds.' },
        { answer: 'Ask them to cancel it.', reply: 'You’ve just asked for fewer customers. Good luck with that meeting.' },
        { answer: 'Start extra servers early, cache that page and ask to send it in batches.', senior: true, reply: 'Spreading it over an hour costs nothing and helps more than anything you could build by tomorrow.' },
      ],
    },
    {
      question: 'A popular cached page expires, and 5,000 requests ask the database for it at once.',
      options: [
        { answer: 'Let one request rebuild it, while the others get the old one.', senior: true, reply: 'It’s called a cache stampede. A slightly old page for a second is much better than no page at all.' },
        { answer: 'Never let it expire.', reply: 'Problem solved, until the price changes and you’re selling at last year’s.' },
        { answer: 'Make the cache bigger.', reply: 'It wasn’t full. Everybody just turned up at the moment it was empty.' },
      ],
    },
  ]}
/>

## When you can't keep up

Sometimes there's too much, and no more servers are coming. Decide what happens, or the system will decide for you, and it has terrible judgement.

- **Say no early.** A quick "try again in a minute" beats a page that spins for 30 seconds and then fails. Google calls this [handling overload](https://sre.google/sre-book/handling-overload/).
- **Set limits for each customer,** so that one enthusiastic script can't ruin it for everyone.
- **Drop the extras.** Switch off recommendations before you switch off paying.

## Growing with AI

- **Your traffic isn't only people.** Crawlers and agents read faster than any human, and they don't sleep. Limits matter more than they used to.
- **AI features grow in money first.** Your servers may be fine while the bill climbs. Use a smaller model where it's good enough, cache what repeats and cap the length of answers.
- **Your limit may be someone else's.** If your model provider allows so many requests a minute, that's your maximum, no matter how many servers you add.
- **It's good at reading slow queries.** Paste in the query plan and ask. Then test the answer on realistic data, because everything's quick with ten rows.

<Checklist counted="done" done="Strong work. No moustache required.">

- <Check id="sd-scale-peak">Looked up the busiest minute of the last month</Check>
- <Check id="sd-scale-first">Named what gives way first, and at what number</Check>
- <Check id="sd-scale-query">Made one slow query fast</Check>
- <Check id="sd-scale-load">Load tested something, somewhere safe, until it gave way</Check>
- <Check id="sd-scale-later">Moved some work that nobody was waiting for into a queue</Check>
- <Check id="sd-scale-down">Checked that it scales back down, too</Check>

</Checklist>

## Next up

That's the set. Put it together and [design a system](../../../quest/design-systems.md), or find out how to [replace one](../../../senior/evolving-systems/replacing-a-system.md) while it's still running.
