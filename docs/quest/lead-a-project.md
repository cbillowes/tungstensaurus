---
sidebar_position: 8
description: How to lead a software project without being anyone's manager, from the first week and the risky parts to sharing the work, keeping people posted and finishing.
---

import Scenarios from '@site/src/components/Scenarios';
import { Check, Checklist } from '@site/src/components/SelfCheck';

# Lead a project

One day the problem is too big for you alone. You get three teammates, a date someone mentioned in a meeting, and the sentence "you'll be leading this one". No new title, no extra hours and nobody reports to you. Congratulations!

This is the step that catches out strong engineers. The habit that got you here, doing the hard parts yourself, now slows everyone down. Your job is to get the project finished, and that's not the same as finishing it.

![An orchestra conductor whose baton weaves three colourful ribbons together](img/conductor.webp)

## Your first week

Before anyone writes much code, get these on one page that everybody can see:

1. **The goal.** What will be different for someone when this is done? If two people give you different answers, you've found your first task.
2. **What you're not doing.** Be specific. This list will save you more time than any tool.
3. **Who decides what.** Scope, design and launch may each belong to a different person. Find out now, not during the argument.
4. **Who you depend on.** Other teams have their own plans. Ask early, and get a name and a date.
5. **What scares you.** See below.

Haven't got a clear goal yet? Start with [scoping vague work](../senior/leadership/scoping-vague-work.md).

### Imagine that it failed

Get everyone together for 30 minutes and say: "It's three months from now, and this went badly. What happened?"

People will happily tell you things they'd never call "risks". Someone knows that the payments team is reorganising. Someone else has never believed the date. Pick the two or three worst answers and do something about them this week.

## Do the scary part first

Most plans start with the easy work, because it feels like progress. Then the hard part turns up in week seven and eats the schedule.

- **Prove the risky bit early.** If it all depends on the old billing system, call the old billing system on day two.
- **Get something running from end to end.** Ugly is fine. A button that does one real thing teaches you more than three finished layers that have never met.
- **Put it in front of people soon.** A handful of real users in week three can save you from polishing the wrong thing.
- **Leave room for the end.** Moving data, permissions, documentation and support always take longer than anyone admits.

## Share the good parts

It's tempting to keep the interesting work and hand out the leftovers. Please don't. People notice, and you become the bottleneck.

- **Hand over problems, not instructions.** "Work out how we handle refunds, and show me two options" beats a list of functions to write.
- **Match the help to the person.** Someone new may want a daily chat. Someone experienced wants you to go away.
- **Keep some work for yourself, but nothing everyone is waiting for.** You'll be interrupted all day, so take the small fixes and the dull jobs.
- **Give AI the well-defined tasks,** and make sure each one has a person who'll answer for it. Don't give it all the work a junior would have learnt from.

There's more on this in [growing other engineers](../senior/leadership/growing-engineers.md).

## Keep people posted

If people keep asking how it's going, you're not telling them often enough. Send a short note every week, on the same day, even when it's boring:

```text
Appointment reminders, week 4 of 8: AT RISK

Done:     texts go out for three test clinics.
Next:     opt-outs, then 50 more clinics.
Worry:    legal hasn't approved the wording. Without it by
          Thursday, we launch a week late.
Need:     Priya, can you help us get an answer?
```

Put the bad news where people will see it, and say what you need. A project that's green for seven weeks and red in the eighth was never green.

When the plan stops working, there are only a few things you can change: do less, take longer or get help. Bring those choices with the one you'd pick. Working weekends isn't on the list, and [adding people late](https://en.wikipedia.org/wiki/Brooks%27s_law) tends to slow things down before it helps.

## What would you do?

<Scenarios
  done="Did you spot it? Leading is mostly making problems visible while they're still small."
  items={[
    {
      question: 'A teammate has said "nearly done" about the same task for two weeks.',
      options: [
        { answer: 'Finish it yourself tonight.', reply: 'The task is done, and they’ve learnt that you don’t trust them. You’ll be finishing the next one too.' },
        { answer: 'Ask them to show you where it is, and what’s in the way.', senior: true, reply: 'It’s usually something they felt silly mentioning. Once you’ve both seen it, you can cut it, split it or find someone who knows.' },
        { answer: 'Wait. They’re an adult.', reply: 'True, and an adult who may not know how to say they’re stuck.' },
      ],
    },
    {
      question: 'Halfway through, a director asks for "one tiny addition".',
      options: [
        { answer: 'Work out what it costs, and let them choose what moves.', senior: true, reply: '"We can, and launch moves by a week. Or we do it straight after." You didn’t say no, and it’s now their trade-off too.' },
        { answer: 'Say yes. They’re a director.', reply: 'It’ll be the first of several. Your date hasn’t changed, but it’s now fiction.' },
        { answer: 'Say no. The scope is agreed.', reply: 'Perhaps they know something new. Find out before you defend the plan.' },
      ],
    },
    {
      question: 'Two senior engineers have argued about the design for a week. Both options would work.',
      options: [
        { answer: 'Let them carry on until they agree.', reply: 'They won’t. Meanwhile, two other people are waiting to start.' },
        { answer: 'Go with whoever has been here longest.', reply: 'Quick, but it teaches everyone that reasons don’t matter.' },
        { answer: 'Write down both, set a time to decide, then choose and explain why.', senior: true, reply: 'If both work, a decision is worth more than a perfect one. Someone will be disappointed, but they’ll have been heard.' },
      ],
    },
    {
      question: 'You’re leading, and you haven’t written any code for eight days. You feel useless.',
      options: [
        { answer: 'Take the most interesting task back.', reply: 'You’ll feel better, and the person who had it won’t.' },
        { answer: 'Check whether the team is moving, and take something small.', senior: true, reply: 'If four people are unblocked, you’ve had a good week. A small fix keeps you close to the code without holding anyone up.' },
        { answer: 'Do your coding in the evenings.', reply: 'That’s two jobs. You’ll be worse at both of them, and very tired.' },
      ],
    },
  ]}
/>

## Finish properly

Projects rarely fail at the end. They just never quite stop.

- **Launch in steps,** and agree beforehand what would make you pause.
- **Check the goal.** Go back to that one-page plan. Did anything change for anyone?
- **Decide who looks after it.** "The project team" won't exist next month.
- **Clear up.** Remove the old version, the flags and the temporary fix from week five.
- **Say thank you, with details.** Tell people, and their managers, exactly what they did. It costs nothing and it's remembered for years.

Then ask the team what they'd do differently, and actually do it next time.

## Start smaller than you think

You don't need to wait for a big project. Any of these will do:

- Lead something that takes two people two weeks.
- Run one part of a bigger project, and send the updates for it.
- Take over a project that's drifting. Writing down where it is counts as leading.
- Organise something dull that everybody wants, such as an upgrade.

Tell your manager: "I'd like to lead the next small project, and I'd like your feedback on how I do it."

<Checklist counted="done" done="They'll be asking you to lead the next one. Sorry.">

- <Check id="lead-one-page">Put a goal, and what we're not doing, on one page</Check>
- <Check id="lead-premortem">Asked the team to imagine that it failed</Check>
- <Check id="lead-scary-first">Tackled the scariest part first</Check>
- <Check id="lead-gave-away">Given away a part I really wanted to do</Check>
- <Check id="lead-bad-news">Shared bad news early, with options</Check>
- <Check id="lead-cut-scope">Cut something so that the rest could ship</Check>
- <Check id="lead-other-team">Got help from a team that didn't have to give it</Check>
- <Check id="lead-owner">Found the finished thing a permanent owner</Check>
- <Check id="lead-credit">Told someone's manager how good their work was</Check>

</Checklist>

## If you read one thing

Try [How I ship projects at big tech companies](https://www.seangoedecke.com/how-to-ship/) by Sean Goedecke. If your project depends on other teams, add [influence without authority](../senior/leadership/influence-without-authority.md).

## Next up

You're doing the job now. Let's get you the title and the salary that go with it: [land the role](land-the-role.md).
