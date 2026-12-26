---
sidebar_position: 6
description: Practise system design the way a senior does it, by working one example from a vague request to a design that survives failure, growth and other people's questions.
---

import Scenarios from '@site/src/components/Scenarios';
import { Check, Checklist } from '@site/src/components/SelfCheck';

# Design a system

You can [take one change to production](craft.md). Now someone asks for something that doesn't exist yet, and there's a whiteboard. Everyone is looking at you. You're holding the pen.

System design has a reputation for being about huge companies and tiny boxes labelled "Kafka". Mostly it's about asking good questions, doing some rough sums and being honest about what will break.

![An architect with a marker pen as tall as a staff, balancing a small model of glowing connected blocks on one hand](img/architect-blocks.webp)

Let's work through one together.

## The request

You build booking software for 2,000 dental clinics. Too many patients forget their appointments, so your product manager asks: **"Can we text people a reminder?"**

It sounds like an afternoon's work. Grab some paper and sketch your answer before you read on. A bad sketch is fine. You'll learn more from comparing it than from nodding along.

### 1. Ask before you draw

Each of these questions changes the design:

| Question | Let's say the answer is |
| --- | --- |
| What are we trying to change? | Fewer missed appointments |
| When should reminders go out? | At 9am the day before, in the clinic's time zone |
| What's worse, a missing reminder or two of them? | Missing. Two is annoying, but nobody loses their slot |
| How late is too late? | After midday, people can't rearrange their day |
| What can the message say? | The time and the clinic. Never the treatment |

Then say what you're leaving out: no replies, no email, no choosing your own time. You can add them once this works.

### 2. Do some rough sums

You don't need to be exact. You need to know whether you're building a shed or an airport.

- 2,000 clinics with 50 appointments each is **100,000 texts a day**.
- Spread over 24 hours, that's just over one a second. Lovely! A shed.
- But they all go out at 9am. If most clinics share a time zone and you want to finish in 15 minutes, it's about **110 a second**.
- Your text message provider allows 50 a second, so it will take **a little over half an hour**. That's well before midday, so it's fine.

The average said "easy" and the peak said "think about it". Always ask about the peak. The sums also saved you from building something faster than you need.

### 3. Start with the boring version

1. A scheduled job finds tomorrow's appointments and saves one **reminder** for each, marked "to send".
2. Workers pick up reminders at a speed the provider allows, and send them.
3. The provider tells you what was delivered, and you record it.

That's one database table, one job and a few workers, in the application you already have. No new services, and no Kafka. You can explain it in a minute, which is a feature.

### 4. Break it on purpose

This is where the senior part starts. Point at each step and ask, "What if this fails halfway?"

| What if | Then |
| --- | --- |
| The job runs twice? | Allow only one reminder per appointment and date, and let the database enforce it |
| A worker sends the text, then crashes before saying so? | It'll be sent again. Give the provider an [idempotency key](../skills/concepts/key-concepts/idempotency.md) if it supports one, or accept the odd duplicate |
| The provider is down? | [Retry with growing, random gaps](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/), and give up at midday |
| The appointment is cancelled at 8:59? | Check it again just before sending |
| The job never runs at all? | Alert when there are no reminders by 9:15. Silence is the failure nobody notices |
| Someone's number now belongs to a stranger? | Keep the details vague, and make it easy to opt out |

Go back to the question about which is worse. You chose duplicates over missing reminders, so sending again after a crash is right. For a payment, it would be a disaster. **The same technical problem has a different answer when the business is different.**

### 5. Know what you'd change, and when

Don't build for ten times the traffic. Do know what would give way first.

Here it's the provider's limit. At ten times the clinics, sending takes over five hours and you miss midday. You'd ask for a higher limit, start earlier or add a second provider. Write that down, with the number that should make someone act, and go home on time.

## What would you do?

Three awkward moments from the design review:

<Scenarios
  done="Requirements first, then the simplest thing that meets them. The boxes come last."
  items={[
    {
      question: 'A teammate wants a separate reminder service with its own database, so that it can scale.',
      options: [
        { answer: 'Agree. Services are the modern way.', reply: 'You’ve just added a network, a deployment and a copy of the appointments that can be out of date, all for a job that fits in one table.' },
        { answer: 'Ask which number the simple version can’t handle.', senior: true, reply: 'If there is one, you’ve learnt something. If there isn’t, you can keep the code in its own module and split it out later.' },
        { answer: 'Say no. We’re not Netflix.', reply: 'You may be right, but you’ve won with a joke instead of a reason. They’ll be back with a longer document.' },
      ],
    },
    {
      question: 'You ask AI for a design. It gives you a tidy diagram with a queue, a cache and four services.',
      options: [
        { answer: 'Present it. It looks very professional.', reply: 'Then someone asks what the cache is for, and the room goes quiet.' },
        { answer: 'Ignore it. Design is for humans.', reply: 'You’d miss a decent reviewer. It’s good at listing failures you forgot.' },
        { answer: 'Delete every box you can’t give a reason for, then ask it to attack what’s left.', senior: true, reply: 'It doesn’t know your numbers, your team or your budget. You do. Let it find the holes, and you decide which ones matter.' },
      ],
    },
    {
      question: 'In the review, someone asks how the design handles daylight saving time. You hadn’t thought of it.',
      options: [
        { answer: 'Say you don’t know, write it down and work it out together.', senior: true, reply: 'That’s what the review is for. It just got cheaper to fix by several weeks.' },
        { answer: 'Say it’s an edge case.', reply: 'It’s an edge case that happens twice a year, to everyone, at once.' },
        { answer: 'Improvise something confident.', reply: 'Now it’s in the notes, and somebody will build it.' },
      ],
    },
  ]}
/>

## The five steps, for next time

They work for a feature, a new product or an interview:

1. **Ask.** Who is it for, what must be true and what are we leaving out?
2. **Count.** How many, how big, how often, and what's the peak?
3. **Sketch.** What's the simplest thing that could work?
4. **Break.** What fails halfway, what runs twice and who could abuse it?
5. **Decide.** What did you choose, what does it cost and what would change your mind?

Write up the last one as a [design doc](../senior/leadership/design-docs.md) or a [decision record](../senior/architecture/making-trade-offs.md#write-it-down). A design that only lives in your head can't be improved by anyone else.

## Fill in the gaps

You'll get stuck somewhere, which is the point. Read about that bit, then go back to your sketch:

| If you got stuck on | Read |
| --- | --- |
| What the data should look like | [Data modelling](../skills/concepts/key-concepts/data-modeling.md) |
| What happens when things fail | [Reliability](../skills/system-design/fundamentals/reliability.md) |
| Handling more traffic | [Scaling](../skills/system-design/fundamentals/scaling.md) and [caching](../skills/concepts/key-concepts/caching.md) |
| One service or several | [Service boundaries](../senior/architecture/service-boundaries.md) |
| Whether to build it at all | [Build or buy](../senior/architecture/build-or-buy.md) |
| Who could misuse it | [OWASP's guide to threat modelling](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) |
| Drawing it clearly | [The C4 model](https://c4model.com/) |

## Practise on these

Give yourself 45 minutes for each, and do the sums before the boxes:

- **A waiting list** that offers a cancelled appointment to the next person. What if two people say yes?
- **An export** of every invoice a customer has ever had. What if there are a million?
- **A stock counter** for a shop with a big sale. What if the last item sells twice?
- **An activity log** that shows who changed what. What if someone has the right to be forgotten?

Then do the best exercise of all: draw the system you work on, and ask the person who has been there longest what you got wrong.

<Checklist counted="done" done="You can keep the pen.">

- <Check id="design-questions">Asked a question that changed the design</Check>
- <Check id="design-sums">Done the sums before choosing the technology</Check>
- <Check id="design-peak">Worked out the busiest minute, not just the average</Check>
- <Check id="design-halfway">Listed what happens when each step fails halfway</Check>
- <Check id="design-removed">Removed a box from a diagram, and nothing got worse</Check>
- <Check id="design-reviewed">Had a design picked apart, and thanked the person who did it</Check>
- <Check id="design-limit">Written down what will give way first, and when to act</Check>

</Checklist>

## Next up

It looks wonderful on the whiteboard. Now let's see what happens when real people use it: [run it in production](production.md).
