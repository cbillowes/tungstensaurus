---
sidebar_position: 1
description: Topics for senior engineers, built around judgement. Architecture trade-offs, evolving live systems and technical leadership.
---

import Scenarios from '@site/src/components/Scenarios';

# Introduction

The [skills](../skills/system-design/introduction.md) pages explain what things are and how they work. These pages start where that runs out: when you know four ways to do something, and each of them has a catch.

That's most of the job. Nobody asks a senior what a queue is. They ask whether to add one, two weeks before a launch, to a system nobody fully understands.

## Warm up

There's more context in real life, so treat these as conversation starters.

<Scenarios
  done="Notice the pattern? Find out more, keep your options open and take the smallest step that teaches you something."
  items={[
    {
      question: 'Two teams keep breaking each other’s code in the same application. Someone suggests microservices.',
      options: [
        { answer: 'Split it. Separate services mean separate problems.', reply: 'If the boundary is wrong, you’ll have the same arguments with network calls in between.' },
        { answer: 'Agree on a boundary inside the application first, and see if it holds.', senior: true, reply: 'A module boundary is cheap to move. Once it has stayed put for a while, splitting it out is far less of a gamble.' },
        { answer: 'Ask everyone to be more careful.', reply: 'They were being careful. The structure is making it hard, so change the structure.' },
      ],
    },
    {
      question: 'You need to rename a column in a busy table, and the app can’t go down.',
      options: [
        { answer: 'Rename it and deploy the new code at the same moment.', reply: 'There’s no such moment. Old and new code overlap during a deployment, and one of them will be looking for a column that isn’t there.' },
        { answer: 'Add the new column, move over in steps, then remove the old one.', senior: true, reply: 'More deployments, each of them boring. You can stop or go back at nearly every step.' },
        { answer: 'Live with the bad name forever.', reply: 'Sometimes the right call! But make it because the name isn’t worth the work, not because the change is scary.' },
      ],
    },
    {
      question: 'Your design is better, but the other team doesn’t want it.',
      options: [
        { answer: 'Ask your manager to overrule them.', reply: 'You might win the decision and lose the people who have to live with it.' },
        { answer: 'Explain it again, with more diagrams.', reply: 'They may have understood it the first time.' },
        { answer: 'Find out what it would cost them.', senior: true, reply: 'They probably know something you don’t. Either the design gets better or you find out what would make it an easy yes.' },
      ],
    },
  ]}
/>

## What's here

### Architecture & trade-offs

Choosing, and being able to explain the choice a year later.

- [Making trade-offs](architecture/making-trade-offs.md): compare options and record the decision
- [Service boundaries](architecture/service-boundaries.md): when to split a service, and where
- [Build or buy](architecture/build-or-buy.md): what's worth owning
- [When not to use a pattern](architecture/when-not-to-use-a-pattern.md): the case for less

### Evolving systems

Most of your career will be spent changing software that already exists.

- [Working with legacy code](evolving-systems/legacy-code.md): change it safely before you understand all of it
- [Replacing a system](evolving-systems/replacing-a-system.md): the strangler fig and its alternatives
- [Zero-downtime migrations](evolving-systems/zero-downtime-migrations.md): change the data while people are using it
- [Changing an API](evolving-systems/changing-an-api.md): when other people depend on it
- [Technical debt](evolving-systems/technical-debt.md): which to pay and which to leave

### Technical leadership

The part that doesn't compile.

- [Design docs](leadership/design-docs.md): get the arguments over with before the code
- [Scoping vague work](leadership/scoping-vague-work.md): turn "make it better" into a plan
- [Influence without authority](leadership/influence-without-authority.md): get agreement from people who don't report to you
- [Growing other engineers](leadership/growing-engineers.md): make yourself less necessary

## How to read a page

Every page has the same shape: a situation, the options, how to choose, what goes wrong and the questions to ask.
Try deciding on the situation before you read the options. If you disagree with the page and can say why, it has done its job.

The situations are made up. The patterns behind them aren't.

:::tip[Something missing?]

Production, security, distributed systems and delivery all deserve a section here. If you've been through it, [write about it](https://github.com/cbillowes/tungstensaurus). There's a [page template](https://github.com/cbillowes/tungstensaurus/blob/main/docs/senior/_template.md) to copy.

:::
