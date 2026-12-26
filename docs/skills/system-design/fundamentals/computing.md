---
description: Servers, containers, functions and GPUs. Answer four questions to find out where your code should run, and who gets woken up when it doesn't.
cover: /img/system-design/computing.webp
---

import WhereToRun from '@site/src/components/SystemDesign/WhereToRun';
import Scenarios from '@site/src/components/Scenarios';
import { Check, Checklist } from '@site/src/components/SelfCheck';

# Computing

Your code has to run somewhere. The cloud is somebody else's computer, and this page is about how much of that computer you'd like to look after.

![A shepherd holding three smiling, glowing clouds on leads](/img/system-design/computing.webp)

## Find a home for it

Think of something you're building, and answer four questions:

<WhereToRun />

It's a first guess, not a verdict. If your company already runs everything one way, that way has a big head start, because someone knows how to fix it at 3am.

## Who does the work?

Every option runs your code. They differ in what's left for you to do:

| Option | You look after | They look after | Good for |
| --- | --- | --- | --- |
| **Your own hardware** | All of it, including the fan | Nothing | Very steady work, strict rules, or a love of cables |
| **Virtual machine** | The operating system and up | The hardware | Odd software, GPUs, old applications |
| **Containers on a cluster** | Your containers, and often the cluster | The machines | Many services, and people to run it |
| **Managed containers** | Your container | The rest | Most web applications |
| **Functions** | Your code | The rest, including scaling to nothing | Bursts, schedules, glue |

As you go down the table, you do less and control less. Moving down is usually worth it. Your customers have never once thanked you for patching an operating system.

## Terms you'll hear in meetings

- **Container:** your application packed with everything it needs, so it runs the same everywhere. That's the theory, and it's mostly true.
- **Kubernetes:** software that keeps lots of containers running across lots of machines. It's brilliant when you have that problem, and a hobby when you don't.
- **Serverless:** there are servers. You just don't have to know their names.
- **Cold start:** the wait while something that was switched off wakes up. Much like you before coffee.
- **Elastic:** it grows when you're busy and shrinks when you're not. Check that it really does the second part. See [autoscaling](../../concepts/autoscaling.md).
- **Region and zone:** a region is a place, such as Frankfurt. Zones are separate data centres within it. Use two or more zones by default, and more regions only with a good reason.
- **Edge:** running code close to your users, to save the trip. It's great for small, quick jobs. If your database stays in Frankfurt, the trip is still there.
- **Hybrid or multi-cloud:** using your own machines as well as a cloud, or several clouds. Sometimes the law or a merger decides that for you. If it's only "in case we want to leave", work out what being ready to leave costs each year.

## When there's AI involved

Calling an AI model isn't like calling a database. Plan for that:

- **It's slow.** An answer can take seconds, and an agent can take minutes. Show progress, or do the work in the background and tell people when it's ready.
- **You pay by the word.** Set a limit for each customer before someone finds out for you what happens without one.
- **It says no.** Providers limit how much you can ask for. Queue the work, and have an answer ready for "not now".
- **You probably don't need a GPU.** Renting a model by the request is simpler. Running your own can make sense if you're busy all day, or if data can't leave the building.
- **Agents need a sandbox.** If AI writes and runs code, run it somewhere with no secrets, little access and a time limit. Treat it like a very fast intern you met this morning.

## What would you do?

<Scenarios
  done="Pick the thing with the least to look after that still does the job."
  items={[
    {
      question: 'A nightly report takes 40 minutes. A teammate wants to move it to functions to save money.',
      options: [
        { answer: 'Check the time limit, and run it as a container job instead.', senior: true, reply: 'Many functions have to finish within minutes. A job still costs nothing while it’s asleep, and it can take as long as it likes.' },
        { answer: 'Split it into 40 functions of one minute each.', reply: 'It could work, and now you also own the thing that puts 40 pieces back together at 4am.' },
        { answer: 'Leave it on the server that’s always on.', reply: 'It’s not a crime. But you’re paying for 24 hours to use 40 minutes.' },
      ],
    },
    {
      question: 'Your team of four wants Kubernetes, "because everyone uses it".',
      options: [
        { answer: 'Yes. It’ll look good on all our CVs.', reply: 'Honest, at least. It’ll also need upgrades, monitoring and someone who understands it when it breaks.' },
        { answer: 'Ask what it would do that a managed service doesn’t.', senior: true, reply: 'There may be a real answer. If there isn’t, containers will move to a cluster later without much fuss.' },
        { answer: 'Never. It’s far too complicated.', reply: 'For four people, probably. "Never" is a long time, though, and you might be forty next year.' },
      ],
    },
    {
      question: 'The cloud bill went up by 60% last month, and nobody knows why.',
      options: [
        { answer: 'Tell everyone to be more careful.', reply: 'They’ll nod. Nobody will know what to do differently, because nobody can see the cost.' },
        { answer: 'Move to a cheaper cloud.', reply: 'You’d spend months moving the same mystery somewhere else.' },
        { answer: 'Sort the bill by size, and look at what’s new in the top three.', senior: true, reply: 'It’s nearly always something forgotten, something chatty or something with no limit. Then add labels and an alert, so that next time takes five minutes.' },
      ],
    },
  ]}
/>

## Make it easy to move

You will change your mind, so leave the door open. The [twelve-factor app](https://12factor.net/) is an old list that still holds up. The ones that matter most:

- **Keep settings out of the code,** and secrets out of everything except a secret store.
- **Don't keep anything on the machine.** It could be gone in a minute. Put files in storage and sessions in a database.
- **Start quickly and stop politely.** Finish what you're doing, then go.
- **Describe your setup [in code](../../practices/iac.md),** so you can rebuild it without relying on someone's memory of which buttons they pressed.

<Checklist counted="done" done="Your clouds are well looked after.">

- <Check id="sd-comp-where">Found out where my code really runs, down to the region</Check>
- <Check id="sd-comp-kill">Stopped a copy of a service on a test system, and watched what happened</Check>
- <Check id="sd-comp-bill">Found out what the service I work on costs each month</Check>
- <Check id="sd-comp-container">Packed an application into a container without copying the instructions blindly</Check>
- <Check id="sd-comp-off">Switched off something nobody was using</Check>

</Checklist>

## Next up

You've got somewhere to run it, and a spare. So who decides which one gets the next request? That's [load balancing](load-balancing.md).
