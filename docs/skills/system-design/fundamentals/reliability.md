---
description: Things break. How to use timeouts, retries, spares and backups so that your customers barely notice, with the sums to back it up.
cover: /img/system-design/reliability.webp
---

import Uptime from '@site/src/components/SystemDesign/Uptime';
import Scenarios from '@site/src/components/Scenarios';
import { Check, Checklist } from '@site/src/components/SelfCheck';

# Reliability

Everything breaks. Disks fail, networks drop, certificates expire and someone called Dave runs a quick script.

A reliable system isn't one where nothing goes wrong. It's one where things go wrong and most people don't notice.

![A calm grandmother in a skydiving suit, with one parachute on her back and a spare under her arm](/img/system-design/reliability.webp)

## The awkward maths

Say every part of your system works 99.9% of the time. That sounds splendid. Now put five of them in a row:

<Uptime />

Two lessons fall out of this. **Every extra part you depend on makes you less reliable,** so fewer boxes is a feature. And **spares help enormously,** if they don't share a weakness. Bad news: they usually share your code. A bug goes to every copy at once.

## Decide what matters first

You can't make everything unbreakable, and you'd go broke trying. For each thing your system does, ask what happens if it stops for an hour:

- **Somebody's hurt, or money goes missing.** Spend your effort here.
- **People are annoyed.** Have a plan B.
- **Nobody notices.** Leave it alone, and perhaps ask why it exists.

Then put a number on it. [Run it in production](../../../quest/production.md#decide-what-working-means) shows you how, along with monitoring, alerts and what to do when it all goes wrong anyway.

## The toolbox

Reach for these roughly in this order. The first few cost an afternoon.

| Tool | What it does | How it bites |
| --- | --- | --- |
| **Timeout** | Stops waiting for something that isn't coming | Many libraries wait for ages by default, or forever |
| **Retry** | Tries again after a small hiccup | Everyone retrying at once can finish off a struggling service |
| **Idempotency** | Makes it safe to do the same thing twice | You need it before the retries, not after |
| **Fallback** | Shows something simpler when a part is down | Nobody tests it until the day it's needed |
| **Circuit breaker** | Stops calling a service that keeps failing | One more setting to get wrong |
| **Bulkhead** | Gives each job its own share of resources, so one can't sink the rest | Some capacity sits idle |
| **Redundancy** | Keeps a spare running | You pay for two, and the spare has to work |
| **Backup** | Brings back data after a mistake | It's only a rumour until you've restored one |

### Retry with manners

Retries deserve special care, because they turn small problems into big ones. If three services in a row each try three times, one click can become 27 calls to the poor service at the end.

- Retry in **one place**, not at every level.
- Wait longer each time, and [add some randomness](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/), so that everyone doesn't come back at once.
- Give up after a few tries.
- Only retry what's [safe to do twice](../../concepts/key-concepts/idempotency.md). "Show my orders" is. "Charge my card" isn't, until you make it so.

### A copy isn't a backup

A copy of your database protects you when a machine dies. It doesn't protect you from `DELETE` without a `WHERE`, because the copy will faithfully delete everything too, within milliseconds.

You need both, plus two answers from the business:

- **How much data can we lose?** An hour's worth? None? (Known as the recovery point, or RPO.)
- **How long can we be down?** (The recovery time, or RTO.)

If they say "none" and "zero", show them the price. The numbers become more flexible.

## What would you do?

<Scenarios
  done="Fail small, fail quickly and have something decent to show while you do."
  items={[
    {
      question: 'The recommendations service is slow, and now the whole shop is slow.',
      options: [
        { answer: 'Add more servers to the shop.', reply: 'Now you have more servers, all waiting politely for the same slow service.' },
        { answer: 'Set a short timeout, and show bestsellers when it’s missed.', senior: true, reply: 'Nobody came for the recommendations. The shop sells, and hardly anyone can tell the difference.' },
        { answer: 'Ask the recommendations team to be faster.', reply: 'Do that too. Meanwhile, their bad day shouldn’t be able to close your shop.' },
      ],
    },
    {
      question: 'A payment request times out. Did the customer pay?',
      options: [
        { answer: 'Try again. It probably failed.', reply: 'A timeout means you don’t know. It may have worked, and now they’ve paid twice.' },
        { answer: 'Show an error and let them sort it out.', reply: 'They’ll press the button again, so it’s the same gamble with a worse mood.' },
        { answer: 'Try again with the same idempotency key.', senior: true, reply: 'If the first one worked, the provider returns that result instead of charging twice. Decide this before launch, not during the refunds.' },
      ],
    },
    {
      question: 'Your AI assistant’s provider has an outage.',
      options: [
        { answer: 'Turn the assistant off gracefully, and leave the rest working.', senior: true, reply: 'Say it’s resting, and keep the search box and the buttons. A second provider can help too, if you’ve tested your prompts with it.' },
        { answer: 'Keep retrying until it’s back.', reply: 'So is everyone else. You’ll also get a surprise when it recovers and answers all of them, at full price.' },
        { answer: 'Switch to another model straight away.', reply: 'It’s a fair idea, but different models behave differently. If you’ve never tested it, your customers are doing it for you.' },
      ],
    },
  ]}
/>

## Reliable enough, with AI in the middle

A normal service fails by giving an error. An AI model can fail by giving a lovely, well-written, wrong answer, with a cheerful `200 OK`.

So check the answer, not only the status. Does it have the right shape? Does that order number exist? Keep people in charge of anything that can't be undone, and measure quality over time, because a new model version can change it while your own code stays the same.

## Break it before it breaks you

You find out whether your plan works either on a quiet Tuesday or on the busiest day of the year. Choose Tuesday.

Start on a test system: stop a server, block the database, or make a service answer slowly, which is often worse than not answering. Guess what will happen first. When you're wrong, you've found something worth fixing. This has a grand name, [chaos engineering](https://principlesofchaos.org/), if you need to put it on a calendar.

<Checklist counted="done" done="You may jump. Check the straps first.">

- <Check id="sd-rel-timeout">Found a call with no timeout, and gave it one</Check>
- <Check id="sd-rel-spof">Named the one part that takes everything down with it</Check>
- <Check id="sd-rel-restore">Restored a backup, and timed it</Check>
- <Check id="sd-rel-fallback">Seen what users see when a dependency is down</Check>
- <Check id="sd-rel-twice">Run the same request twice, and checked that it only counted once</Check>
- <Check id="sd-rel-break">Broken something on purpose, with permission</Check>

</Checklist>

## Next up

Not all trouble is failure. Sometimes it's success, all at once, on a Friday. On to [scaling](scaling.md).

If you want to go deeper, Google's chapter on [cascading failures](https://sre.google/sre-book/addressing-cascading-failures/) shows how one small problem takes down everything, and Martin Fowler explains [circuit breakers](https://martinfowler.com/bliki/CircuitBreaker.html).
