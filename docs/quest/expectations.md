---
sidebar_position: 2
description: What people expect from a senior software engineer, what AI changes about that, and how to build the experience to back it up.
---

import { ExampleNotes, Examples, Expectation } from '@site/src/components/SelfCheck';
import Scenarios from '@site/src/components/Scenarios';

# Expectations

Being a senior software engineer is a bit like being Gandalf. You guide the fellowship, you know which mines to avoid and people expect you to turn up precisely when things catch fire.

The good news is that nobody expects magic. They expect good judgement, follow-through and someone who makes the whole team better.
The [introduction](introduction.md) covers the skills to learn. This page is what they look like on an ordinary Tuesday, now that Tuesdays come with AI.

![Intense Jacked-Up computer workstation](img/orange-computer-station.webp)

## What would a senior do?

A quick warm-up. Pick what you'd do, not what you think I want to hear. Real life has more context than this, so feel free to argue with me.

<Scenarios
  done="You made it. Notice how few of those were about code? That's most of the secret."
  items={[
    {
      question: 'It’s Thursday. The feature is due on Friday and you now know it won’t be ready.',
      options: [
        { answer: 'Say nothing and work all night.', reply: 'Heroic, but tired people write Monday’s bugs. And if it still isn’t ready, everyone finds out at the worst moment.' },
        { answer: 'Tell people today, and offer a smaller version or a new date.', senior: true, reply: 'Bad news early is just planning. You’ve given everyone a choice while there’s still one to make.' },
        { answer: 'Mention it on Friday afternoon, quietly.', reply: 'A classic. Now nobody has time to change the plan, and they’ll trust your next date a little less.' },
      ],
    },
    {
      question: 'A stakeholder asks for a real-time dashboard with 14 charts.',
      options: [
        { answer: 'Ask what decision the dashboard will help them make.', senior: true, reply: 'It might need 14 charts. It might need one number in a weekly email. Either way, you’ll be solving the real problem.' },
        { answer: 'Start building. They asked for it, after all.', reply: 'You may well build exactly what they asked for, and then watch nobody open it.' },
        { answer: 'Say no. Dashboards are where data goes to die.', reply: 'Possibly true, but there’s a real need behind the request and you haven’t found out what it is.' },
      ],
    },
    {
      question: 'A product manager built a working prototype with AI over the weekend. They’d like it live on Monday.',
      options: [
        { answer: 'Explain, at length, why it isn’t real software.', reply: 'You may be right, and they’ll never show you a prototype again.' },
        { answer: 'Put it live. It works, doesn’t it?', reply: 'It works for one person, on one laptop, with no attackers. Your customers are less considerate.' },
        { answer: 'Thank them, then work out what it would take to run it safely.', senior: true, reply: 'It’s the clearest requirements document you’ll get all year. Keep the idea, check security, data and support, then agree on a date.' },
      ],
    },
    {
      question: 'Production is down and you’re fairly sure whose change caused it.',
      options: [
        { answer: 'Name them in the channel, so everyone knows.', reply: 'Now the one person who understands the change is busy feeling awful, and people will hide the next mistake.' },
        { answer: 'Roll back, keep people posted and work out the cause later.', senior: true, reply: 'Stop the bleeding first. Afterwards, ask how the system let it through, because next time it could be your change.' },
        { answer: 'Find the root cause before touching anything.', reply: 'A lovely instinct for tomorrow. Customers would like the site back today.' },
      ],
    },
    {
      question: 'Your week is full and someone brings you an "urgent" request.',
      options: [
        { answer: 'Ask what it should replace, and agree it with whoever sets the priorities.', senior: true, reply: 'You’re not refusing. You’re making the trade-off visible, so your evenings don’t quietly pay for it.' },
        { answer: 'Say yes. You’ll find the time somewhere.', reply: 'You will: in your evenings, your sleep and eventually your health. I don’t recommend it.' },
        { answer: 'Ignore the message until it goes away.', reply: 'Sometimes it does! Usually it comes back with your manager copied in.' },
      ],
    },
  ]}
/>

## What people expect

Got a recent example of any of these? Add it as you go. One line is plenty, and [your notes](#your-notes) will be ready for your next one-to-one, review or interview.

No example? That's not a failure. It's the experience to ask for next.

<Examples>

## Own the outcome

Finishing the ticket is nice. Solving the problem is the job.

<Expectation id="ex-ownership" name="See things through">

### See things through

People can hand you a problem and stop worrying about it.

- You ask questions until a vague request becomes a clear plan.
- You chase the loose ends, then check whether it worked. "Merged" and "fixed" are different words.

**Get better at it:** lead something small from start to finish, with help from [How I ship projects at big tech companies](https://www.seangoedecke.com/how-to-ship/).

</Expectation>

<Expectation id="ex-predictable" name="Be predictable">

### Be predictable

Nobody needs you to be fast every time. They need to know what's coming.

- You estimate in ranges, name the risky bits and include time for review, not only for writing the code.
- You share bad news early, while it's still small enough to be boring.

**Get better at it:** compare each estimate with what happened. It's humbling, and it works. Here's [a technique worth stealing](https://jacobian.org/2021/may/25/my-estimation-technique/).

</Expectation>

<Expectation id="ex-business" name="Know the business">

### Know the business

Code is how you help. It isn't why the company exists, however much we'd like it to be.

- You know who uses your software, what they need and who pays for it.
- You ask whether it's worth building at all. Cheap to build still means someone has to look after it.

**Get better at it:** sit in on a few support calls, then read [Don't Call Yourself A Programmer](https://www.kalzumeus.com/2011/10/28/dont-call-yourself-a-programmer/).

</Expectation>

## Make sound technical calls

You're still expected to be good with computers. Sorry.

<Expectation id="ex-quality" name="Raise the quality bar">

### Raise the quality bar

Your code should be easy to change, and so should the code around you.

- You write code a tired teammate can follow, because one day that teammate is you.
- You find out why old code is there before you delete it, and improve it in small, safe steps.

**Get better at it:** pick the code everyone avoids and make one part of it better. Here's how to [work with legacy code](../senior/evolving-systems/legacy-code.md).

</Expectation>

<Expectation id="ex-trade-offs" name="Choose with evidence">

### Choose with evidence

"It depends" is only a senior answer if you finish the sentence.

- You look at what else a change will touch, then bring two or three options and a recommendation.
- You take your time over decisions that are hard to undo, move quickly on the rest and write down why.

**Get better at it:** record your next big choice as an [architectural decision record](https://adr.github.io/), then read [Choose Boring Technology](https://mcfunley.com/choose-boring-technology).

</Expectation>

<Expectation id="ex-operations" name="Keep it safe and running">

### Keep it safe and running

Production is where your code lives. Visit often.

- You think about failure, security and rollback before launch, not during the outage.
- In an incident you stay calm, share updates and look for causes, not culprits.

**Get better at it:** join an incident review or shadow whoever is on call. Google's chapter on [blameless postmortems](https://sre.google/sre-book/postmortem-culture/) is free.

</Expectation>

<Expectation id="ex-ai" name="Answer for AI's work">

### Answer for AI's work

"The AI wrote it" is the new "it works on my machine".

- You can explain and defend everything you ship, however it was written.
- You help the team agree on what AI may touch, what it mustn't see and who checks the result.

**Get better at it:** take one AI-written change and review it as if you'll be on call for it. You will be. Then borrow a few [patterns for working with agents](https://simonwillison.net/guides/agentic-engineering-patterns/).

</Expectation>

<Expectation id="ex-learning" name="Keep learning">

### Keep learning

There's a new tool every week. Working out whether you need it is the skill that lasts.

- You can get useful in an unfamiliar codebase or language without waiting for a course.
- You try new things somewhere safe before betting the company on them.

**Get better at it:** build one small thing with a tool you don't know, then tell your team what you would and wouldn't use it for.

</Expectation>

## Bring people with you

A brilliant engineer nobody wants to work with is just an expensive single point of failure.

<Expectation id="ex-communication" name="Communicate clearly">

### Communicate clearly

The best design in the world is no use if it only makes sense inside your head.

- You adjust the detail to the listener. The CEO doesn't need to hear about the mutex.
- You keep it short and mean every word. Nobody wants to read four pages you didn't write either.

**Get better at it:** describe your current project on one page for someone who doesn't code. Google's [technical writing courses](https://developers.google.com/tech-writing) are free.

</Expectation>

<Expectation id="ex-mentoring" name="Help others grow">

### Help others grow

If you're the only person who can fix it, that isn't job security. That's a cancelled holiday.

- You coach people towards an answer instead of grabbing the keyboard.
- You leave juniors real problems to solve, not just AI output to approve. That's how you learnt.

**Get better at it:** pair with someone once a week, and read up on [growing engineers](../senior/leadership/growing-engineers.md).

</Expectation>

<Expectation id="ex-leadership" name="Lead without the title">

### Lead without the title

Leading means making it easier for the group to do good work. No cape or direct reports required.

- You help a stuck discussion reach a decision, even if it isn't your favourite one.
- You share the credit, own your mistakes and pick up some of the dull jobs.

**Get better at it:** run the next retro or design discussion. Then read [Being Glue](https://noidea.dog/glue), on valuable work that goes unnoticed.

</Expectation>

## Stay in one piece

This one rarely makes it into the job description. It should.

<Expectation id="ex-pace" name="Work at a pace you can keep">

### Work at a pace you can keep

You can't do any of the above on fumes. And when you answer messages at midnight, others think they should too.

- You say what will have to wait when something new lands on your plate.
- You take proper time off, and ask for help before it's an emergency.

**Get better at it:** choose one [self-care skill](introduction.md#self-care-skills). If you're already exhausted, talk to someone you trust or a professional. That comes before any promotion.

</Expectation>

## Your notes

<ExampleNotes />

</Examples>

## What nobody should expect

Some expectations deserve a polite "no". You can be an excellent senior without:

- **Knowing everything.** Knowing how to find out is enough. So is "I don't know, let me check."
- **Being ten times faster because of AI.** Drafts are quicker. Understanding, reviewing and agreeing still take as long as they take.
- **Producing the most code.** Some of your best days will end with less code than they started with.
- **Always being available.** On-call should have a rota, and it shouldn't be a list with only your name on it.
- **Never being wrong.** You'll be wrong with more context, and you'll recover faster.
- **Becoming a manager.** It's a different job, not the next level. Many companies have a technical path beyond senior.

## The same title, different jobs

What people want from you depends a lot on where you work.

| Where | They'll probably lean on you for | Watch out for |
| --- | --- | --- |
| Start-up | A bit of everything, quickly, with little guidance | Everything being urgent, forever |
| Large company | Working across teams, writing things down, getting agreement | Meetings about meetings |
| Agency or consultancy | Handling clients, deadlines and new codebases | Moving on before you see how it turned out |
| Small team, only senior | Setting the standards and answering all the questions | Having nobody to learn from, so find a mentor elsewhere |

Ask how each place uses AI, too. The answers run from "it's banned" to "it has its own desk".

When you start a new job, don't guess. Ask your manager: **"What would make you say, six months from now, that hiring me was a great decision?"**
Then spend the first few weeks listening before you suggest rewriting anything.

## Turn expectations into a promotion

1. **Get the real list.** Ask for your company's career ladder. If there isn't one, ask your manager to describe a senior they rate highly.
2. **Compare notes.** Share [yours](#your-notes) and ask, "Where do you see it differently?"
3. **Show what changed.** Fewer incidents, a quicker checkout, a teammate who can now do it alone. Anyone can generate output.
4. **Ask for the missing experience.** Be specific: "I'd like to lead the next incident review" is easier to say yes to than "I'd like to grow."
5. **Agree on what counts.** Find out what evidence is needed, who decides and when.
6. **Check in regularly.** Once a month beats one nervous conversation a year.

Many companies want to see you working at the next level for a while before they change your title. That's common, but it shouldn't go on forever.
If you keep meeting the bar and the bar keeps moving, it's fair to take your notes and talk to someone else.

## Keep going

If you read one more thing, make it [On Being A Senior Engineer](https://www.kitchensoap.com/2012/10/25/on-being-a-senior-engineer/) by John Allspaw. It's about maturity rather than technology, and it has aged very well.
For more, there's the [resource list](introduction.md#resources-for-the-road) in the introduction.

Next up: [choose a language](choose-language.md). Try not to start a war about it.
