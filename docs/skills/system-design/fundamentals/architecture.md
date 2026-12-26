---
description: Monoliths, microservices, events and hexagons. What each shape is good at, what it costs and how to choose without following the crowd.
cover: /img/system-design/architecture.webp
---

import Scenarios from '@site/src/components/Scenarios';
import { Check, Checklist } from '@site/src/components/SelfCheck';

# Architecture

Architecture is the set of decisions that are annoying to change later. Everything else is just code.

Most of it comes down to one question: **where do you draw the lines?** Draw them well and each team can work without tripping over the others. Draw them badly and changing a button takes three teams and a calendar invite.

![A beekeeper holding a honeycomb made of large, separate, glowing rooms](/img/system-design/architecture.webp)

There are two kinds of line: between things you deploy, and inside the code. People mix them up all the time, so let's take them one by one.

## What do you deploy?

| Shape | What it is | Good when | The catch |
| --- | --- | --- | --- |
| **Monolith** | One application, deployed in one go | You're starting out, or your team is small | Without lines inside, everything ends up touching everything |
| **Modular monolith** | One application with firm walls inside | Several people or teams share one codebase | Someone has to defend the walls |
| **Microservices** | Many small applications that talk over a network | Teams need to release without waiting for each other | You've swapped function calls for a network, which fails |
| **Serverless functions** | Small pieces of code that run when something happens | Work comes in bursts, or glues other things together | Harder to test, follow and move |

The arrows between those boxes can be drawn in two ways. **Ask and wait** is simple to follow, but you're stuck if nobody answers. **Announce and move on**, or [event-driven](../../paradigms/event-driven.md), keeps things apart, but good luck finding out who's listening.

### Start with one

If you don't know which to choose, choose the monolith, with walls. You can [split it later](https://martinfowler.com/bliki/MonolithFirst.html), when you know where the lines belong. Shopify runs one of the largest Ruby on Rails applications around and [chose walls over splitting it up](https://shopify.engineering/shopify-monolith).

Microservices mostly solve a people problem: too many teams, one release queue. If you've got one team, you'd be paying for [all the hard parts](https://martinfowler.com/articles/microservice-trade-offs.html) without the reason to have them.

A warning sign is the **distributed monolith**: lots of services that all have to be released together. It has every disadvantage of both, and it's surprisingly easy to build.

## What's inside?

These work in a monolith and in a microservice alike. The more rules your business has, the more they help.

<details>
<summary>**Layers:** each one only talks to the one below</summary>

Usually that's the screen, then the business rules, then the database. Everyone understands it on their first day.

**Watch out for** changes that touch every layer to add one field, and business rules that quietly slide down into the database code.

</details>

<details>
<summary>**MVC:** separate the data, the screen and the traffic control</summary>

Models hold data and rules, views show it and controllers connect the two. Rails, Django (which uses different names), Laravel and Spring MVC all work roughly like this.

**Watch out for** the controller that does everything. There's one in every codebase. You're probably thinking of it now.

</details>

<details>
<summary>**Hexagonal or Clean Architecture:** keep the business rules in the middle</summary>

The rules in the middle know nothing about the database, the web framework or the payment provider. Those plug in from outside, so you can test the rules quickly and replace the rest. Alistair Cockburn's [original article](https://alistair.cockburn.us/hexagonal-architecture) is still a good read.

**Watch out for** using it when there aren't any rules. If your application saves a form and shows it again, you'll write six files to move one name.

</details>

<details>
<summary>**Slices:** one folder for each thing users can do</summary>

Everything for "refund an order" lives together, instead of being spread over folders for controllers, services and helpers. A change usually stays in one place. That suits AI agents too, because they need to read less to be useful.

**Watch out for** copies of the same rule in several slices. Some repetition is fine. Two different ways to calculate tax isn't.

</details>

<details>
<summary>**Polylith:** small bricks, put together in different ways</summary>

You keep all the code in one place as small components, then choose which ones go into each thing you deploy. You can work as if it's one application and still release several. It started in Clojure, and there's a [short introduction](https://www.youtube.com/watch?v=Xz8slbpGvnk) and a [longer talk](https://www.youtube.com/watch?v=pebwHmibla4), as well as the [documentation](https://polylith.gitbook.io/polylith).

**Watch out for** the learning curve. New people won't have seen it before, so budget some time and a whiteboard.

</details>

## What would you do?

<Scenarios
  done="The best shape is the one your team can explain, change and look after. Fashion comes last."
  items={[
    {
      question: 'You’re starting a new product with three engineers. The CTO read an article about microservices.',
      options: [
        { answer: 'Build one application with clear modules, and say when you’d split it.', senior: true, reply: 'You’ve said yes to the idea and no to the bill. "When two teams keep blocking each other" is a much better trigger than an article.' },
        { answer: 'Build eight services, so you’re ready to grow.', reply: 'That’s nearly three services each. You’ll be running infrastructure instead of finding out whether anyone wants the product.' },
        { answer: 'Explain why the article is wrong.', reply: 'It may be right, for the company that wrote it. Talk about your three engineers instead.' },
      ],
    },
    {
      question: 'Two services always have to be deployed together, or something breaks.',
      options: [
        { answer: 'Write a script that deploys both.', reply: 'It works, and it hides the problem. You’re now maintaining a script that pretends two things are one thing.' },
        { answer: 'Add a third service between them.', reply: 'Now you have to deploy three things together.' },
        { answer: 'Ask whether they should be one service, or whether the line’s in the wrong place.', senior: true, reply: 'If they change together, they probably belong together. Merging services isn’t failure, it’s tidying up.' },
      ],
    },
    {
      question: 'An AI agent offers to restructure the whole codebase into Clean Architecture by tonight.',
      options: [
        { answer: 'Let it. When will you get another chance?', reply: 'Tomorrow you own 400 changed files that nobody has read, in a style nobody chose.' },
        { answer: 'Pick the part that hurts most, and have it move just that.', senior: true, reply: 'You can review it, learn from it and stop if it doesn’t help. The agent makes the typing cheap. Understanding it still costs the same.' },
        { answer: 'Refuse. Architecture is for humans.', reply: 'Humans should decide it, yes. But moving files about is a fine job for something that doesn’t get bored.' },
      ],
    },
  ]}
/>

## Keep the lines where you drew them

An architecture that only exists on a diagram lasts about two sprints. Lines get crossed one reasonable shortcut at a time, and AI crosses them faster, because it copies whatever it finds nearby.

- **Write the rules down,** in the repository, where people and agents both read them.
- **Test the rules.** Tools such as ArchUnit or dependency-cruiser can fail the build when the billing code imports from the website.
- **Give every part an owner.** "Everyone" is not an owner.
- **Record the big choices,** with [the reasons](../../../senior/architecture/making-trade-offs.md#write-it-down). Otherwise someone will undo them, and it might be you.

<Checklist counted="done" done="You may now own a hexagonal mug.">

- <Check id="sd-arch-drawn">Drawn the system I work on, and had someone correct it</Check>
- <Check id="sd-arch-line">Named one line that's in the wrong place</Check>
- <Check id="sd-arch-monolith">Argued for the boring option, out loud</Check>
- <Check id="sd-arch-trigger">Written down what would make us split something, or merge it</Check>
- <Check id="sd-arch-rule">Turned one architecture rule into a test</Check>

</Checklist>

## Next up

Ready to split something? Read [Service boundaries](../../../senior/architecture/service-boundaries.md) first. Otherwise, find it somewhere to live: [Computing](computing.md).
