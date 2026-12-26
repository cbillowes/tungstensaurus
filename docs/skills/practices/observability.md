---
sidebar_position: 5
description: Be able to ask your system what's wrong, and get an answer. Find out why the checkout is slow, with three places to look.
cover: /img/practices/observability.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import Scenarios from '@site/src/components/Scenarios';
import { slowCheckout } from '@site/src/components/Concepts/practices';

# Observability

Being able to see what's going on inside your system, from the outside, without having to change it first.

![A doctor kneeling to listen to a small robot's glowing chest with a stethoscope](/img/practices/observability.webp)

## The idea

**Monitoring** answers the questions that you thought of in advance. Is it up? Is the disk full? **Observability** is for the questions that you didn't think of, such as why it's slow for people in Portugal, on Tuesdays, on a phone.

There are three things to look at, and each answers a different question:

<Demo {...slowCheckout} />

## Which one?

| Signal | What it is | It tells you | What it costs |
| --- | --- | --- | --- |
| **Metrics** | Numbers over time | *That* something's wrong | Little, as long as you don't add a label for every customer |
| **Traces** | One request, step by step | *Where* it goes wrong | More, so most teams keep only some of them |
| **Logs** | What happened, in detail | *Why* it goes wrong | The most, and people are always surprised |

They're best when they're connected. Give each request an ID that goes everywhere it goes, so that you can hop from the graph to the trace to the log.

## Example

Log facts that you can search for, not sentences:

```js
// Which order? Which customer? How long?
console.log('Payment was slow again!!');

// Now you can ask questions
console.log(JSON.stringify({
  event: 'payment.charged',
  requestId: 'a41',
  orderId: 81,
  durationMs: 4650,
  tries: 3,
}));
```

For the rest, use [OpenTelemetry](https://opentelemetry.io/docs/concepts/observability-primer/). It's an open standard that nearly every tool understands, and it can trace most common libraries without you changing much. If you switch to another tool later, your code can stay as it is.

## What to measure first

Google's [four golden signals](https://sre.google/sre-book/monitoring-distributed-systems/) are a good start for anything that answers requests:

1. **Latency.** How long does it take? Look at the slowest 5%, not the average.
2. **Traffic.** How much is there?
3. **Errors.** How much of it fails?
4. **Saturation.** How full is it, and what runs out first?

Then add one that the business would recognise, such as tickets sold per minute. If that drops to zero, something's wrong, even if all four of the others look lovely.

## Watch out for

- **Dashboards with 60 graphs.** Nobody looks at them until something breaks, and then nobody knows where to look. Make one for "are customers happy?", and link to the rest.
- **Alerts that nobody acts on.** If the right response is to ignore it, delete it. There's more about that in [running it in production](../../quest/production.md).
- **Secrets and personal details in logs.** Logs get copied everywhere. Leave out passwords, tokens and whatever a customer typed.
- **The bill.** It can grow faster than your traffic. Decide what you keep, and for how long.

## What would you do?

<Scenarios
  done="Ask what customers notice, follow one request, and leave clues for the next person."
  items={[
    {
      question: 'A customer says that the site is slow. All of your graphs are green.',
      options: [
        { answer: 'Tell them that it’s fine on our side.', reply: 'It’s fine on your graphs. They’re on the other side.' },
        { answer: 'Find their request, and see where the time went.', senior: true, reply: 'One real, slow request is worth more than an average. If you can’t find it, you’ve just learned what to add. Measure in the browser too, because that’s where they are.' },
        { answer: 'Add more servers.', reply: 'It might even help. You won’t know why, though, and you’ll be paying for it every month.' },
      ],
    },
    {
      question: 'The logging bill has doubled. You’ve been asked to halve it.',
      options: [
        { answer: 'Keep everything for half as long.', reply: 'It’s simple, and sometimes it’s right. But most of what you keep will still be noise.' },
        { answer: 'See which lines cost the most, and drop what nobody has ever searched for.', senior: true, reply: 'It’s usually a handful of chatty lines, such as a health check that says “OK” every second. Keep all of the errors, and only some of the successes.' },
        { answer: 'Turn off the logs of the busiest service.', reply: 'The busiest one is where you’ll need them.' },
      ],
    },
    {
      question: 'AI has looked at the incident and says that the database caused it. It sounds very sure.',
      options: [
        { answer: 'Restart the database.', reply: 'If it was right, you’ve lost the evidence. If it was wrong, you now have two problems.' },
        { answer: 'Ask what it saw, and check that one thing yourself.', senior: true, reply: 'It’s quick at finding things that happened at the same time. Whether one caused the other is a different question. What would you expect to see if it were wrong?' },
        { answer: 'Ignore it, and start from the beginning.', reply: 'It read 40,000 lines in the time it took you to sit down. Use it as a tip, not as a verdict.' },
      ],
    },
  ]}
/>

## With AI

- **It's a great reader.** Ask it to find what changed at 14:05, or to write that query in a language you use twice a year.
- **It can only see what you recorded.** Good events with clear names help it as much as they help you.
- **Ask it for clues while you build.** "What would I need to know if this broke at night?" is a good question to ask before you merge.
- **Watch your AI features as well.** Record the model, the time, the number of tokens, the cost and which tools it called. They can be up, fast and completely wrong, so check a sample of the answers too.

## Try it

Take one request from yesterday, from a real customer. Can you say what happened to it at every step, and how long each one took, without deploying anything? Where the trail goes cold is where to add the next clue.

When something does break, [run it in production](../../quest/production.md) has the part about staying calm.
