---
sidebar_position: 3
description: Make releases so small and so ordinary that nobody holds their breath. Release a bug, and decide how many people meet it.
cover: /img/practices/continuous-delivery.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import Scenarios from '@site/src/components/Scenarios';
import { releaseIt } from '@site/src/components/Concepts/practices';

# Continuous delivery

Keep your software ready to release at any moment, and release it often, in small pieces.

![A relaxed milkman strolling along with a crate of glowing bottles, holding one out](/img/practices/continuous-delivery.webp)

## The idea

If releasing is scary, people do it less often. So each release gets bigger, and scarier. The way out feels wrong at first: **do it more often**, until it's as exciting as the milk arriving.

A small change is easier to check and easier to undo. When something breaks, you know what it was, because there's only one thing it could have been.

You'll still release bugs. Everyone does. You can decide how much it matters:

<Demo {...releaseIt} />

## Three terms that people mix up

| Term | What it means |
| --- | --- |
| **Continuous integration** | Everyone merges small changes into the main branch, at least daily, and tests run on every one |
| **Continuous delivery** | Every change that passes *could* go live. A person decides when |
| **Continuous deployment** | Every change that passes *does* go live. Nobody presses anything |

The first is the hardest, because it's a habit and not a tool. If your branch is three weeks old, you don't have it, whatever the pipeline is called.

## A pipeline

One road to production, and everything takes it:

```yaml
name: Deliver
on:
  push:
    branches: [main]

jobs:
  deliver:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build
      - run: ./deploy.sh staging
      - run: ./check.sh staging      # can someone still buy a ticket?
      - run: ./deploy.sh production
```

Put the quick checks first, so that a typo fails in seconds. Aim for ten minutes in total. If it takes an hour, people will save up their changes, and you're back at the start.

## Ways to let it out slowly

- **Feature flag.** The code is live, but switched off. Turn it on for yourself, then for a few people, then for everyone. **Deploying and releasing are now two different things**, and that's the best trick on this page.
- **Canary.** A few percent of the traffic goes to the new version. Compare it with the old one before you go on.
- **Blue-green.** Two complete copies, with the traffic going to one. Move it to the other, and move it back if you don't like what you see.
- **Rolling.** Replace the servers a few at a time. It's what most platforms do for you, and both versions run together for a while.

## Watch out for

- **Database changes.** You can undo code in a minute. You can't undo a deleted column. Make changes that [the old version can live with](../../senior/evolving-systems/zero-downtime-migrations.md) as well.
- **Flags that stay forever.** Give each one an owner and a date, or you'll have 200 switches and nobody who dares to touch them.
- **A way back that nobody has tried.** Practise undoing on a quiet day.
- **Two roads.** If there's a quick way around the pipeline "for emergencies", every day will have an emergency.

## What would you do?

<Scenarios
  done="Small, often, and easy to undo. Boring is the goal."
  items={[
    {
      question: 'After two bad releases, a manager wants to release once a month, with a sign-off meeting.',
      options: [
        { answer: 'Agree. Slower is safer.', reply: 'Now each release holds a month of changes. When one breaks, good luck finding which.' },
        { answer: 'Ask what went wrong, and offer smaller releases with a quick way back.', senior: true, reply: 'They want fewer bad days, and so do you. Show them how many people were hit and for how long, and what would have halved it. A meeting rarely would have.' },
        { answer: 'Send them an article about continuous delivery.', reply: 'You’re right, and you’ve lost.' },
      ],
    },
    {
      question: 'Your new checkout takes three weeks to build. How do you keep merging?',
      options: [
        { answer: 'On a branch, until it’s finished.', reply: 'Three weeks of other people’s changes will be waiting for you at the end, and they’re not in a good mood.' },
        { answer: 'In small pieces on main, behind a flag that’s off.', senior: true, reply: 'It’s live from the first day, and nobody can see it. By the time you switch it on, there’s hardly anything new about it.' },
        { answer: 'Straight on main. Customers are patient.', reply: 'Half a checkout is an interesting thing to sell.' },
      ],
    },
    {
      question: 'It’s Friday, 3pm. A small change has passed every check.',
      options: [
        { answer: 'Never release on a Friday.', reply: 'It’s a fine rule if undoing takes hours. But then the slow undo is what needs fixing.' },
        { answer: 'Release it, if you can watch it for a while and undo it in a minute.', senior: true, reply: 'If you trust your pipeline on Tuesday, Friday isn’t special. If it changes the database, or you’re leaving at ten past, Monday’s a lovely day as well.' },
        { answer: 'Release it and go home.', reply: 'You’ll hear how it went. At about nine.' },
      ],
    },
  ]}
/>

## With AI

More code is written, and it's written faster. The pipeline decides whether that means more value or just more trouble.

- **Your checks matter more than ever.** They look at every change just as hard, whoever or whatever wrote it.
- **Keep changes small.** An agent will happily hand you 3,000 lines. You're allowed to ask for ten changes of 300.
- **Let it read the failures.** It's quick at finding the one line that matters in 4,000 lines of output.
- **Guard the road.** An agent that can edit the pipeline can remove the check it doesn't pass. Have a person review those files, and don't give it the keys to production.

## Is it working?

[DORA](https://dora.dev/guides/dora-metrics/) has studied this for years, and it comes down to a few questions. How long does a change take to go live? How often do you release? How many releases cause trouble, and how fast do you recover?

Teams that are good at one tend to be good at the others. Speed and safety aren't opposites here. Use the numbers to compare yourself with last year, not with the team next door.

## Try it

Time it. Change one word on a page, and see how long it takes to reach a customer. Write down where it spent its time waiting. It's usually not the computer.

Then read about [feature toggles](https://martinfowler.com/articles/feature-toggles.html), and [infrastructure as code](iac.md), so that the place you deliver to is as repeatable as the delivery.
