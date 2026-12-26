---
sidebar_position: 7
description: How a senior software engineer looks after a live system, from choosing what to measure to leading an incident, learning from it and handling the cost.
---

import Scenarios from '@site/src/components/Scenarios';
import { Check, Checklist } from '@site/src/components/SelfCheck';

# Run it in production

Everything works on the whiteboard. Whiteboards have no users, no expired certificates and no one called Dave running a quick script.

[Your craft](craft.md) got the change live. This step is about what happens over the next few years, when you're the person people look at when it stops working. It's where a lot of senior judgement comes from, because production marks your homework and it doesn't grade on effort.

![A calm firefighter holding a mug of coffee, with a smoking server tucked under one arm](img/calm-firefighter.webp)

## Decide what "working" means

"Is the site up?" is a surprisingly bad question. It can be up and still be useless.

Start with something a customer would notice, then put a number on it. Take the [appointment reminders](design-systems.md) from the last step:

| | In words | For the reminders |
| --- | --- | --- |
| **Indicator** | What you measure | The share of reminders sent before midday |
| **Objective** | How good is good enough | 99.9% over 30 days |
| **Error budget** | How much failure that allows | 1 in every 1,000 may be late |

Why not 100%? Because each extra nine costs more than the last, and your customers' phones aren't that reliable either. For a website, 99.9% over 30 days allows about 43 minutes of downtime.

The budget settles arguments. Plenty left? Ship that risky change. All spent? Fix what's breaking first. Google's chapter on [service level objectives](https://sre.google/sre-book/service-level-objectives/) has the longer version.

## See what's going on

You can't add a log line to last night. Before you launch, make sure you can answer these without deploying anything:

- **Is it working for customers?** Watch the indicator you chose above.
- **What changed?** Put deployments and configuration changes on the same graph. It's usually the answer.
- **What happened to this one person?** Give each request an ID and carry it through your [logs, metrics and traces](https://opentelemetry.io/docs/concepts/observability-primer/).
- **What's about to run out?** Disk space, connections, certificates and patience.

Keep personal details, passwords and tokens out of the logs. They get copied to more places than you'd think.

### Alert on pain, not on noise

A good alert means someone must do something, now. If the right response is "ignore it, it does that", delete it. People who are woken by nonsense learn to sleep through the real one.

For everything that does wake people, write a few lines: what it means, what to check first and how to stop the damage. Write it for someone who is half asleep and has never seen this system. One day that'll be you, minus the second part.

## When it breaks

It will. You don't need to be the one who finds the cause. You need to make it easier for everyone to think.

1. **Say it's an incident.** Out loud, early. You can always call it off.
2. **Give people jobs.** One person leads, one updates everybody else and the rest investigate. If you're leading, keep your hands off the keyboard.
3. **Stop the damage first.** Roll back, switch it off or send traffic elsewhere. You can be curious later.
4. **Change one thing at a time,** and write down when. Three fixes at once is how you get a fourth problem.
5. **Keep people posted,** even when there's no news. "Still looking, next update at 14:30" stops twelve people from asking.

An update only needs three things:

```text
What's happening: some patients didn't get today's reminder.
What we're doing: we've undone this morning's release and are resending.
Next update: 14:30, or sooner if anything changes.
```

AI can read logs faster than you, and suggest causes you hadn't considered. It can also be very sure about the wrong one. Ask it what evidence would prove it wrong, and don't let it change production on its own while everyone's stressed.

### Try one

<Scenarios
  done="Stop the damage, tell people, then get curious. In that order."
  items={[
    {
      question: 'It’s 9:20 and no reminders have gone out. A release went live at 8:45. Nobody’s sure that it’s related.',
      options: [
        { answer: 'Read the diff until you’re certain.', reply: 'You’ll understand it beautifully by lunchtime, which is when the reminders stop being useful.' },
        { answer: 'Roll it back now, if that’s safe, and investigate while it’s happening.', senior: true, reply: 'If it helps, you’ve fixed it. If it doesn’t, you’ve ruled out the most likely cause for the price of a deployment.' },
        { answer: 'Write a quick fix and deploy it.', reply: 'Now there are two untested changes in production, and one of them was written in a panic.' },
      ],
    },
    {
      question: 'The rollback works, but 40,000 people didn’t get a reminder. It’s 11:30.',
      options: [
        { answer: 'Resend everything as fast as possible.', reply: 'The provider allows 50 a second, so that’s over 13 minutes if all goes well. Did you check who already got one, or which appointments were cancelled?' },
        { answer: 'Leave it. They’ll get tomorrow’s.', reply: 'Tomorrow’s reminder is for somebody else’s appointment.' },
        { answer: 'Try a small batch, check it, then send the rest and tell the clinics.', senior: true, reply: 'There’s just enough time to be careful. Repairs cause plenty of second incidents, and clinics would rather hear it from you.' },
      ],
    },
    {
      question: 'It turns out a teammate changed the time zone setting. In the review meeting, someone says they should have been more careful.',
      options: [
        { answer: 'Ask what made it easy to get wrong and hard to notice.', senior: true, reply: 'Careful people make mistakes every day. A test, a safer setting or an earlier alert will still be there when everybody’s tired.' },
        { answer: 'Agree, and add "be more careful" to the actions.', reply: 'It’s free, it’s quick and it has never worked.' },
        { answer: 'Change the subject to spare their feelings.', reply: 'Kind, but now nobody learns anything, and they know exactly what you were avoiding.' },
      ],
    },
  ]}
/>

## Make it worth the trouble

An incident is an expensive lesson. You've already paid, so you may as well attend.

Within a few days, write down what happened, how you noticed, what helped, what got in the way and what you'll change. Leave blame out of it, or people will leave things out too. Google's chapter on [learning from failure](https://sre.google/sre-book/postmortem-culture/) explains how.

Then pick **two or three actions**, each with a name and a date. A list of 15 is a wish. Good ones make the problem impossible, easier to spot or quicker to undo.

Other people's disasters are cheaper than your own, so read some of those as well. [GitLab lost data and told everyone how](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/), and [Facebook disappeared from the internet](https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/).

## The quiet work

Most of looking after a system is dull on purpose. Put these in the calendar, because they'll never feel urgent until they are:

| Every so often | Ask |
| --- | --- |
| **Backups** | When did we last restore one? Until you have, it's only a rumour |
| **Updates** | Which dependencies have security fixes waiting? |
| **Access** | Who, or which AI agent, can still change production, and do they need to? |
| **Secrets** | Could we replace every key by tomorrow if one leaked? |
| **Cost** | What are the three biggest items on the bill, and would anyone miss them? |
| **Capacity** | What runs out first if we grow, and when? |
| **On-call** | Who was woken this month, by what, and how do we stop it? |

That last one matters. If the rota regularly ruins people's sleep, the system isn't reliable. It's being held up by tired people, and I [don't recommend that](https://curiousprogrammer.dev/blog/my-body-was-screaming-i-did-not-listen).

## No production to practise on?

You can still get most of the experience:

- **Shadow someone.** Ask to sit in on the next incident or on-call shift, and take the notes.
- **Rehearse.** Pick a failure and talk through it as a team: who'd notice, what would you check, where's the button?
- **Run something small.** Put a side project online with one real user, an alert and a backup. Then break it.
- **Read incident reports.** Here's [a big collection](https://github.com/danluu/post-mortems). Stop before the cause and guess.

<Checklist counted="done" done="Your pager is quiet. Don't say it out loud.">

- <Check id="prod-objective">Agreed what "working" means, with a number</Check>
- <Check id="prod-deleted-alert">Deleted an alert that nobody acts on</Check>
- <Check id="prod-runbook">Written instructions that someone else followed without me</Check>
- <Check id="prod-traced">Followed one customer's request through the whole system</Check>
- <Check id="prod-incident-role">Led an incident, or written the updates for one</Check>
- <Check id="prod-review">Run a review that ended with fewer than four actions, all of them done</Check>
- <Check id="prod-rehearsed">Rehearsed a failure before it happened for real</Check>
- <Check id="prod-bill">Read the cloud bill and found something to switch off</Check>

</Checklist>

## Next up

You can build it and keep it alive. The next problem is too big to do alone, so it's time to [lead a project](lead-a-project.md).
