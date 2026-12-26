---
sidebar_position: 5
description: The craft of a senior software engineer, from a vague idea to software running in production, with what AI can take on and what's still yours.
---

import ShipIt from '@site/src/components/ShipIt';
import { Check, Checklist } from '@site/src/components/SelfCheck';

# Your craft

You [know your language](mastery.md). Lovely! That's a bit like a chef knowing their knives. People still expect dinner.

Your craft is everything it takes to turn a vague idea into software that works, keeps working and doesn't make your teammates cry. AI can help with all of it. It just won't be the one apologising to customers.

![A chef lifting a silver lid to serve a laptop with colourful steam rising from it](img/chef-laptop.webp)

## Ship a feature

Customers want to download all their invoices at once. AI wrote a first draft before your coffee went cold, so you have four days left. Each of these takes a day. What's worth doing?

<ShipIt />

You can't do everything, and something always goes wrong. The craft is choosing **what you can afford to get wrong**. Start with whatever would hurt the most and be hardest to undo.

## Follow a change from idea to production

Every change goes through these six steps, even if some of them take five minutes.

### 1. Find the real problem

The cheapest code to maintain is the code you talked everyone out of.

- Ask who it's for, what they do today and how you'll know it helped.
- Learn the domain. If you build invoicing software, find out what accountants complain about.
- [Slice it up](../senior/leadership/scoping-vague-work.md) so something useful ships early, and estimate in ranges.

**AI can** summarise feedback and suggest questions. **You still** talk to people. They'll tell you things nobody wrote down.

### 2. Design it

Good design is mostly deciding what you'll regret least.

- Start with the simplest thing that could work, then ask what breaks it: more users, more data, a slow network, a Monday.
- Choose where data lives with care. Code is easy to change; a table with 200 million rows is not.
- Use a [pattern](../skills/system-design/design-patterns/introduction.md) when you have the problem it solves, and know [when not to](../senior/architecture/when-not-to-use-a-pattern.md).
- [Write down](../senior/leadership/design-docs.md) what you chose, what you didn't and [what it costs](../senior/architecture/making-trade-offs.md).

Want to try a bigger one? [Design a system](design-systems.md) works through an example.

**AI can** offer three designs and argue against yours. **You still** choose, because it doesn't know your team, your budget or what happened last time.

### 3. Build it

Write code as if the next reader is tired, new and slightly annoyed. It might be you.

- Make small changes that each do one thing. They're easier to review, test and undo.
- Follow the project's style, even where yours is obviously better.
- Leave a [useful commit message](https://cbea.ms/git-commit/). "Fix stuff" helps nobody, including future you.

**AI can** write most of the first draft. **You still** set the direction, keep the changes small and throw away what you don't need.

### 4. Prove it works

"It works on my machine" is a fine start. Sadly, we don't ship your machine.

- Use many fast tests for the logic, some for how the parts fit together and a few for the whole journey. There's more in [testing](../skills/practices/testing.md).
- Test what would hurt: money, permissions, lost data and the empty list everyone forgets.
- Break the code on purpose. If the tests stay green, they're decoration.
- [Review](../skills/practices/code-review.md) the design and the risks first. Let a tool argue about the commas.

**AI can** write tests and catch slips in review. **You still** decide what "correct" means. Tests written from the code will happily agree with its bugs.

### 5. Ship it

Releases should be boring. If yours need a countdown and a group chat, there's work to do.

- [Automate](../skills/practices/continuous-delivery.md) the build, the tests and the deployment, so that releasing is one button.
- Keep your [infrastructure in code](../skills/practices/iac.md), not in the memory of someone called Dave.
- Release to a few people first, perhaps behind a [feature flag](https://martinfowler.com/articles/feature-toggles.html).
- Know how to undo it before you do it, especially with [database changes](../senior/evolving-systems/zero-downtime-migrations.md).

**AI can** write the pipeline and explain why it failed. **You still** decide who, or what, gets the keys to production.

### 6. Keep it running

Congratulations, it's live. You now have a pet.

- Check that it solved the problem from step 1. This is the step everyone forgets.
- Use [logs, metrics and traces](../skills/practices/observability.md) to see what's going on, and [only wake people](https://sre.google/sre-book/monitoring-distributed-systems/) for things they can fix.
- When it's slow, measure before you optimise. The culprit is rarely the one you suspected.
- Pay off [technical debt](../senior/evolving-systems/technical-debt.md) where you work most, and delete what nobody uses.

There's a lot more to this step, so it has [its own page](production.md).

**AI can** search the logs and suggest causes. **You still** make the call during an incident, and make sure it doesn't happen twice.

## How much do you need to know?

Go deep in one or two areas and know enough of the rest to ask good questions. You don't need to be the database expert. You do need to notice when it's time to fetch one.

| Area | Enough to be useful | Start here |
| --- | --- | --- |
| **Algorithms and data structures** | You notice the loop that will be fine until there are a million rows | [Data structures](../skills/fundamentals/data-structures/intro.md) |
| **Databases** | You can model data, read a query plan and say why you chose SQL or NoSQL | [Use The Index, Luke](https://use-the-index-luke.com/) |
| **Git** | You can undo a mistake without cloning the repo again | [Learn Git Branching](https://learngitbranching.js.org/) |
| **Architecture** | You can explain why it's one service or ten, and "Netflix does it" isn't the reason | [Service boundaries](../senior/architecture/service-boundaries.md) |
| **Distributed systems** | You assume the network will fail, and that messages will arrive twice | [Distributed systems](../skills/concepts/key-concepts/distributed-systems.md) |
| **Cloud and delivery** | You can deploy on one platform and know roughly what it costs | [DORA's capabilities](https://dora.dev/capabilities/) |
| **Security** | You ask "what could someone do with this?" before someone does | [OWASP Top Ten](https://owasp.org/www-project-top-ten/) |
| **Accessibility** | You can use what you built with only a keyboard | [Learn Accessibility](https://web.dev/learn/accessibility) |

Ask AI to explain anything here at your level, using your own system as the example. Then check what it says before you repeat it in a meeting.

## Bring everyone with you

Software is a team sport, even for those of us who chose it to avoid team sports.

- **Product and design:** join early, while changing the plan is still free. Offer options, not just obstacles.
- **Your team:** make it safe to ask, to disagree and to be wrong. [Help people grow](../senior/leadership/growing-engineers.md), and share what you know before your holiday.
- **People who don't code:** say what it means for them. "Checkout will be down for ten minutes" beats a tour of the message queue.
- **Other teams:** you can't order them to help, so learn to [influence without authority](../senior/leadership/influence-without-authority.md).
- **The process:** Scrum, Kanban or a wall of sticky notes, the point is to finish small things and learn from them. If a meeting no longer helps, suggest dropping it. You'll be a hero.

Agree as a team how you use AI, too: what it may touch, what it must never see and how much review its work gets. AI can fill a review queue much faster than people can empty it.

## What's slowing you down?

Open the one that sounds familiar. That's probably the next thing to work on.

<details>
<summary>"We keep building things nobody uses."</summary>

Go back to step 1. Before the next feature, talk to three people who'd use it and ask what they do today, not whether they like your idea. People are far too polite about ideas. [The Mom Test](https://www.momtestbook.com/) is a short, funny book about exactly this.

</details>

<details>
<summary>"Everyone is scared of deploying."</summary>

Deploy smaller changes, more often. Big releases are scary because so much can go wrong at once. Practise rolling back on a quiet day, so it isn't new on a loud one.

</details>

<details>
<summary>"Pull requests sit there for days."</summary>

Make them smaller, and say what you'd like looked at. Then review someone else's before you start something new. If AI is producing more than the team can review, slow the AI down, not the reviewing.

</details>

<details>
<summary>"The same bugs keep coming back."</summary>

Write a test that fails because of the bug, then fix it. Afterwards, ask what let it through. If the same file is always involved, it's asking for help. [Legacy code](../senior/evolving-systems/legacy-code.md) has some gentle ways to start.

</details>

<details>
<summary>"Only one person understands this part."</summary>

If it's you, pair with someone on the next change and let them drive. If it's someone else, ask to be that person. Either way, write down the bits that surprised you.

</details>

## Small things to practise

You don't need a new job or a side project for these. Pick one this week:

<Checklist counted="practised" done="Your craft is in good shape. So, probably, is your weekend.">

- <Check id="craft-measured">Check whether something I shipped solved the problem</Check>
- <Check id="craft-alternatives">Write down two designs I rejected, and why</Check>
- <Check id="craft-small-pr">Split a big pull request into pieces someone can enjoy</Check>
- <Check id="craft-broke-tests">Break some code on purpose to see if the tests notice</Check>
- <Check id="craft-query-plan">Read the query plan of a slow query</Check>
- <Check id="craft-rollback">Practise a rollback when nothing is on fire</Check>
- <Check id="craft-restore">Restore a backup somewhere safe, to prove that it works</Check>
- <Check id="craft-keyboard">Use my own feature with only a keyboard</Check>
- <Check id="craft-deleted">Delete code that nobody needs</Check>
- <Check id="craft-plain-words">Explain a technical decision to someone who doesn't code</Check>

</Checklist>

## If you read one thing

Make it [Software Engineering at Google](https://abseil.io/resources/swe-book), which is free online. You're probably not Google, so borrow the reasoning and leave the scale. There's more in the [resource list](introduction.md#resources-for-the-road).

## Next up

That's one change, safely delivered. Next, a blank whiteboard and a vague request: [design a system](design-systems.md).
