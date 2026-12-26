---
sidebar_position: 2
description: What people expect a senior to know about system design, how deep to go, and something small to try for each skill.
cover: /img/system-design/expectations.webp
---

import { Skill, SkillCheck, SkillResults } from '@site/src/components/SelfCheck';

# Expectations

You don't need to know how to run Netflix. Netflix has people for that.

You need to take a problem nobody has drawn yet, find a design that fits it and explain what it costs. This page lists the skills behind that, so you can see which ones to work on.

![A mountain guide with a coil of rope, holding out a glowing compass](/img/system-design/expectations.webp)

## What changes when you're senior

The diagrams look much the same. What changes is everything around them:

| | Mid-level | Senior |
| --- | --- | --- |
| **The problem** | Solves the one in the ticket | Checks that it's the right one |
| **The options** | Knows a good way to do it | Knows three, and what's wrong with each |
| **Failure** | Handles errors in the code | Asks what happens when a whole part disappears |
| **Size** | "It should scale" | "It's fine up to 500 a second, and then the database gives way" |
| **Other people** | Follows the design | Makes it easy to question the design |
| **Later** | Ships it | Has to live with it, and designs accordingly |

## Choose what to work on

Press **Work on this** beside anything that made you look away. You'll get something small to try.

<SkillCheck>

### Before the diagram

- <Skill id="sd-questions" name="Asking questions first" next="In your next planning meeting, ask what happens if we don't build this at all.">Find out who it's for, what must be true and what you can leave out.</Skill>
- <Skill id="sd-estimates" name="Rough sums" next="Work out how many requests a second your busiest endpoint gets. Guess first, then check.">Turn "lots of users" into requests a second, gigabytes and money. Being within ten times is often enough.</Skill>
- <Skill id="sd-tradeoffs" name="Weighing options" next="Take a decision your team has already made, and write down the best argument against it.">[Compare choices](../../senior/architecture/making-trade-offs.md) by what they cost, not by who's shouting.</Skill>

### The design

- <Skill id="sd-shape" name="Choosing a shape" next="Draw the system you work on in five boxes. If you can't, that's interesting.">Know the common [architectures](fundamentals/architecture.md) and when the boring one wins. It's more often than you'd think.</Skill>
- <Skill id="sd-data" name="Looking after data" next="Pick one table. Who writes to it, who reads it and what breaks if two people do both at once?">Choose how to [model](../concepts/key-concepts/data-modeling.md), store and change it. Code is easy to replace. Data isn't.</Skill>
- <Skill id="sd-apis" name="Designing APIs" next="Read one of your APIs as if you'd never seen it. Note the first thing you had to guess.">Make them hard to misuse, and [possible to change](../../senior/evolving-systems/changing-an-api.md) once people depend on them.</Skill>
- <Skill id="sd-messages" name="Working with queues and events" next="Find something in your system that users wait for but don't need to. An email is a good suspect.">Know when to do work later, and what to do when the same message [arrives twice](../concepts/key-concepts/idempotency.md).</Skill>

### The bad days

- <Skill id="sd-failure" name="Planning for failure" next="Choose one service you depend on and find out what your users see when it's down.">Use timeouts, retries and spares, and [fail in small pieces](fundamentals/reliability.md).</Skill>
- <Skill id="sd-growth" name="Finding the limit" next="Ask what your system runs out of first: connections, memory, disk or budget.">Know what [gives way first](fundamentals/scaling.md) as you grow, and what you'd do about it.</Skill>
- <Skill id="sd-security" name="Thinking like an attacker" next="Change an ID in one of your own URLs, on a test system, and see whose data you get.">Decide who can do what, trust nothing from outside and [look for trouble](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) while it's still a drawing.</Skill>
- <Skill id="sd-operate" name="Being able to see it" next="Pick a graph on your dashboard and ask who looks at it. If nobody does, delete it.">Plan how you'll [release it, watch it and undo it](../../quest/production.md) before you build it.</Skill>

### The people

- <Skill id="sd-explain" name="Explaining it" next="Explain a design to someone who isn't an engineer. Stop when they can repeat it back.">Draw it clearly, and write a [design doc](../../senior/leadership/design-docs.md) that people finish reading.</Skill>
- <Skill id="sd-review" name="Taking a review well" next="Ask the quietest person in the room what worries them, then wait.">Invite people to find the holes, and change your mind in public.</Skill>
- <Skill id="sd-ai" name="Designing with AI, and for it" next="Ask AI to review a design you know well. Count what it got right, what it missed and what it made up.">Use it to find gaps. If it's part of your product, plan for answers that are slow, expensive or wrong.</Skill>

### Your list

<SkillResults />

</SkillCheck>

## What you can skip

- **Memorising how famous companies do it.** Their designs answer their problems, and half of them have changed since the blog post.
- **Knowing every cloud product.** Know what kind of thing you need, then look up what it's called this year.
- **Kubernetes, unless you use it.** It's fine not to have an opinion. It's rather restful.
- **Being right straight away.** Seniors change their designs all the time. They just do it while it's still cheap.

## How to get the practice

Reading helps, but nobody learned to swim from a book about water.

1. **Draw what you have.** Then ask someone who's been there longer what you got wrong.
2. **Go to design reviews,** even if you only listen. The questions are worth more than the answers.
3. **Read about disasters.** Incident reports show you which part of the design mattered.
4. **[Work through an example](../../quest/design-systems.md),** pen in hand, sums before boxes.

Interviewing soon? Hello Interview has a good [free guide](https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction), and [Land the role](../../quest/land-the-role.md) covers the rest.

## Next up

Every design starts with a shape, so let's look at [architecture](fundamentals/architecture.md).
