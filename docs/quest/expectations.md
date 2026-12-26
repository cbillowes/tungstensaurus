---
sidebar_position: 2
description: What people expect from a senior software engineer, what it looks like in practice and how to build the experience to back it up.
---

import { ExampleNotes, Examples, Expectation } from '@site/src/components/SelfCheck';
import Scenarios from '@site/src/components/Scenarios';

# Expectations

Being a senior software engineer is a bit like being Gandalf. You guide the fellowship, you know which mines to avoid and people expect you to turn up precisely when things catch fire.

The good news is that nobody expects magic. They expect good judgement, follow-through and someone who makes the whole team better.
The [introduction](introduction.md) covers the skills to learn. This page is about what those skills look like on an ordinary Tuesday.

> **An excerpt from [Levels of Seniority](https://roadmap.sh/guides/levels-of-seniority) from roadmap.sh**\
> The seniority of a developer cannot just be decided by their age, years of experience or technical knowledge that they have got.
> There are other factors in play here — their perception of work, how they interact with their peers and how they approach problems.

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
      question: 'A teammate’s pull request works, but it isn’t how you would have written it.',
      options: [
        { answer: 'Rewrite it for them. It’s quicker.', reply: 'Quicker today. Tomorrow you’ll be rewriting the next one too, and they’ll have learnt to wait for you.' },
        { answer: 'Leave 37 comments.', reply: 'Somewhere in there is one that matters. They’ll never find it.' },
        { answer: 'Approve it, and share your idea as an optional suggestion.', senior: true, reply: 'If it’s correct and clear, "different" isn’t a defect. Save the firm comments for things that will break.' },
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
      question: 'You’ve inherited a service that is ugly, old and makes the company money.',
      options: [
        { answer: 'Propose a full rewrite in your favourite language.', reply: 'The old code is full of odd fixes for real problems. A rewrite gets to discover each of them again, live.' },
        { answer: 'Back away slowly and never touch it.', reply: 'Understandable. But the things nobody dares to touch tend to break at the worst time.' },
        { answer: 'Learn why it’s like that, add tests and improve the parts you need to change.', senior: true, reply: 'Less glamorous, much safer. It keeps making money while you tidy up.' },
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

## How to use this page

Here are 13 things people expect of a senior. For each one, jot down something you've done recently. One line is plenty.
At the end you'll have [notes](#your-notes) to take into a one-to-one, a performance review or an interview.

Blank boxes aren't failures. They tell you which experience to ask for next. Nobody is strong in all 13, including the people who write the job adverts.

<Examples>

## Own the outcome

Finishing the ticket is nice. Solving the problem is the job.

<Expectation id="ex-ownership" name="See things through">

### See things through

People expect to hand you a problem and stop worrying about it.

- You turn a vague request into a clear plan, and ask questions until it is one.
- You chase the loose ends: the migration, the docs, the person waiting on another team.
- You check whether it worked after release. "Merged" and "fixed" are different words.

**Get better at it:** ask to lead something small from start to finish, then read [How I ship projects at big tech companies](https://www.seangoedecke.com/how-to-ship/) by Sean Goedecke.

</Expectation>

<Expectation id="ex-predictable" name="Be predictable">

### Be predictable

Nobody needs you to be fast every time. They need to know what's coming.

- You break work into pieces that are useful on their own.
- You estimate in ranges and name the risky bits.
- You share bad news early, while it's still small enough to be boring.

**Get better at it:** write down each estimate and compare it with what happened. It's humbling, and it works. Jacob Kaplan-Moss explains [a technique worth stealing](https://jacobian.org/2021/may/25/my-estimation-technique/).

</Expectation>

<Expectation id="ex-business" name="Know the business">

### Know the business

Code is how you help. It isn't why the company exists, however much we'd like it to be.

- You know who uses your software, what they're trying to do and who pays for it.
- You can talk to sales, support and finance without needing an interpreter.
- You suggest the cheaper option, even when the expensive one would be more fun to build.

**Get better at it:** sit in on a few support calls. Then read [Don't Call Yourself A Programmer](https://www.kalzumeus.com/2011/10/28/dont-call-yourself-a-programmer/) by Patrick McKenzie.

</Expectation>

<Expectation id="ex-big-picture" name="See the big picture">

### See the big picture

You look past your own corner of the code to the system, the teams and the people around it.

- You ask what else a change will touch before it touches it.
- You bring two or three options, with a recommendation, instead of one grand plan.
- You fix the cause when you can, not just this week's symptom.

**Get better at it:** draw your system on one page and ask a colleague what's missing. *Thinking in Systems* by Donella Meadows and our [system design](../skills/system-design/introduction.md) pages will fill in the gaps.

</Expectation>

## Make sound technical calls

You're still expected to be good with computers. Sorry.

<Expectation id="ex-quality" name="Raise the quality bar">

### Raise the quality bar

Your code should be easy to change, and so should the code around you.

- You write code a tired teammate can follow, because one day that teammate is you.
- You test what matters and can explain what you left out.
- You automate the nagging, so reviews can be about ideas instead of commas.

**Get better at it:** pick the code everyone avoids and make one part of it better. If you need to justify the time, Martin Fowler asks [Is High Quality Software Worth the Cost?](https://martinfowler.com/articles/is-quality-worth-cost.html) Spoiler: yes.

</Expectation>

<Expectation id="ex-trade-offs" name="Choose with evidence">

### Choose with evidence

"It depends" is only a senior answer if you finish the sentence.

- You measure before you optimise, and build a small experiment before a big argument.
- You spend time on decisions that are hard to undo and move quickly on the rest.
- You write down what you chose and why, and change your mind when the facts do.

**Get better at it:** record your next big choice as an [architectural decision record](https://adr.github.io/). Then read [Choose Boring Technology](https://mcfunley.com/choose-boring-technology) by Dan McKinley.

</Expectation>

<Expectation id="ex-operations" name="Keep it safe and running">

### Keep it safe and running

Production is where your code lives. Visit often.

- You think about failure, security and rollback before launch, not during the outage.
- You add the logs, metrics and alerts you'd want at 3am.
- In an incident you stay calm, share updates and look for causes, not culprits.

**Get better at it:** join an incident review, or shadow whoever is on call. Google's chapter on [blameless postmortems](https://sre.google/sre-book/postmortem-culture/) and the [OWASP cheat sheets](https://cheatsheetseries.owasp.org/) are both free.

</Expectation>

<Expectation id="ex-learning" name="Keep learning">

### Keep learning

Tools change. Working out how a new one behaves, and whether you need it at all, is the skill that lasts.

- You can get useful in an unfamiliar codebase or language without waiting for a course.
- You try new things somewhere safe before betting the company on them.
- You use AI to go faster, check what it gives you and take responsibility for the result.

**Get better at it:** build one small thing with a tool you don't know, then tell your team what you'd use it for and what you wouldn't. Peter Norvig's [Teach Yourself Programming in Ten Years](https://norvig.com/21-days.html) will help with the impatience.

</Expectation>

## Bring people with you

A brilliant engineer nobody wants to work with is just an expensive single point of failure.

<Expectation id="ex-communication" name="Communicate clearly">

### Communicate clearly

The best design in the world is no use if it only makes sense inside your head.

- You adjust the detail to the listener. The CEO doesn't need to hear about the mutex.
- You put decisions in writing, where people can find them.
- You listen, repeat back what you heard and ask the "silly" question everyone else is avoiding.

**Get better at it:** write a one-page summary of your current project for someone who doesn't code. Google's [technical writing courses](https://developers.google.com/tech-writing) are free and mercifully short.

</Expectation>

<Expectation id="ex-mentoring" name="Help others grow">

### Help others grow

If you're the only person who can fix it, that isn't job security. That's a cancelled holiday.

- You share context and coach people towards an answer instead of grabbing the keyboard.
- You give feedback that is kind, specific and about the work.
- You hand over interesting work, not just the bits you're bored of.

**Get better at it:** offer to pair with someone once a week. *The Coaching Habit* by Michael Bungay Stanier teaches you to ask more and advise less, and there's more on [mentorship](mastery.md#mentorship) here.

</Expectation>

<Expectation id="ex-leadership" name="Lead without the title">

### Lead without the title

Leading means making it easier for the group to do good work. No cape or direct reports required.

- You help a stuck discussion reach a decision, even if it isn't your favourite one.
- You raise problems with a suggestion attached, and speak up when someone is being talked over.
- You share the credit, own your mistakes and pick up some of the dull jobs.

**Get better at it:** run the next retro or design discussion. Read [Being Glue](https://noidea.dog/glue) by Tanya Reilly too: it's about valuable work that goes unnoticed, and why you shouldn't be the only one doing it.

</Expectation>

<Expectation id="ex-legacy" name="Respect what came before">

### Respect what came before

Legacy code is code that survived. Somebody made the best call they could with a deadline and half the facts.

- You find out why something is there before you delete it.
- You improve things in small, safe steps and save the big rewrite for when you can prove it's needed.
- You run `git blame` for context, and accept with grace when it turns out to be you.

**Get better at it:** ask the longest-serving person on your team for the story behind the strangest part of the code. Then look up [Chesterton's Fence](https://fs.blog/chestertons-fence/) and see how to [work with legacy code](../senior/evolving-systems/legacy-code.md).

</Expectation>

## Stay in one piece

This one rarely makes it into the job description. It should.

<Expectation id="ex-pace" name="Work at a pace you can keep">

### Work at a pace you can keep

You can't do any of the above if you're running on fumes. Your habits also set the tone: when you answer messages at midnight, others think they should too.

- You say what will have to wait when something new lands on your plate.
- You take proper time off, and leave things so that nobody needs to call you.
- You ask for help before it's an emergency.

**Get better at it:** choose one [self-care skill](introduction.md#self-care-skills) and start there. If you're already exhausted, talk to someone you trust or a professional. That comes before any promotion.

</Expectation>

## Your notes

<ExampleNotes />

</Examples>

## What nobody should expect

Some expectations deserve a polite "no". You can be an excellent senior without:

- **Knowing everything.** Knowing how to find out is enough. So is "I don't know, let me check."
- **Being the fastest typist.** Some of your best days will end with less code than they started with.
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

When you start a new job, don't guess. Ask your manager: **"What would make you say, six months from now, that hiring me was a great decision?"**
Then spend the first few weeks listening before you suggest rewriting anything.

## Turn expectations into a promotion

1. **Get the real list.** Ask for your company's career ladder. If there isn't one, ask your manager to describe a senior they rate highly.
2. **Compare notes.** Share [yours](#your-notes) and ask, "Where do you see it differently?"
3. **Ask for the missing experience.** Be specific: "I'd like to lead the next incident review" is easier to say yes to than "I'd like to grow."
4. **Agree on what counts.** Find out what evidence is needed, who decides and when.
5. **Check in regularly.** Once a month beats one nervous conversation a year.

Many companies want to see you working at the next level for a while before they change your title. That's common, but it shouldn't go on forever.
If you keep meeting the bar and the bar keeps moving, it's fair to take your notes and talk to someone else.

## Keep going

If you read one more thing, make it [On Being A Senior Engineer](https://www.kitchensoap.com/2012/10/25/on-being-a-senior-engineer/) by John Allspaw. It's about maturity rather than technology, and it has aged very well.
For more, there's the [resource list](introduction.md#resources-for-the-road) in the introduction.

Next up: [choose a language](choose-language.md). Try not to start a war about it.
