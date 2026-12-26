---
sidebar_position: 9
description: How to land a senior software engineer role, through a promotion or a new job, with help choosing your stories, preparing for interviews, comparing offers and starting well.
---

import Scenarios from '@site/src/components/Scenarios';
import { Check, Checklist } from '@site/src/components/SelfCheck';

# Land the role

Here's an annoying truth. Doing the work of a senior and being called one are two separate projects, and nobody assigns you the second.

You've done the hard part. Now you need to help other people see it, without turning into someone who says "personal brand" at dinner.

![A delighted astronaut who has just landed, holding a plain orange flag and carrying a battered briefcase](img/astronaut-landing.webp)

## Stay or go?

| | Get promoted | Get hired |
| --- | --- | --- |
| **You need** | Evidence, and someone who'll argue for you | Good stories, and interview practice |
| **It helps that** | People have seen your work | You start with a clean slate |
| **Watch out for** | A bar that keeps moving | A title that means something else there |
| **Choose it when** | There's a senior job to do, and your manager can say what's missing | You've asked, and the answer is vague or always "next year" |

You can try both. Interviewing teaches you what you're worth, even if you stay.

For the promotion route, follow the steps in [turn expectations into a promotion](expectations.md#turn-expectations-into-a-promotion). The rest of this page helps with either.

## Collect your stories

Whoever is deciding will ask some version of "tell me about a time when". Prepare five or six real stories, and you can answer almost anything:

| A time when you | It shows |
| --- | --- |
| Took something [from vague to finished](lead-a-project.md) | You can be handed a problem |
| Made a [hard technical choice](design-systems.md) | You weigh up costs, and don't just follow fashion |
| Dealt with [something breaking](production.md) | You stay calm and learn from it |
| Disagreed with someone | You can do it without leaving a crater |
| Helped somebody get better | You make the team stronger |
| Got it wrong | You're honest, and safe to work with |

For each one, write a few lines: **what was going on, what you did, what changed and what you'd do differently.** The last part is what makes it sound senior.

Here's the same story, told twice:

> **Before:** "I migrated the reminder system to a queue using TypeScript and PostgreSQL."
>
> **After:** "Reminders were failing about once a week, and clinics were losing appointments. I suggested moving them to a queue, and led two people through it in a month. We've had one failure since. I'd involve the support team sooner next time, because they knew about half the problems already."

Say "I" for what you did and "we" for what the team did. Use real numbers, and if you don't have one, say so. Interviewers ask follow-up questions, and invented numbers don't survive them.

Can't fill a row? That's the experience to ask for next. Your [notes](expectations.md#your-notes) are a good place to look first.

## Your CV

Someone will give it less than a minute, and software may read it first. Make both of their jobs easy.

- **Lead with results.** "Cut failed payments by a third" beats "responsible for payments".
- **Show the size of the problem.** How many users, how many people, how much money, how vague was it?
- **Cut the technology list.** Keep what you'd be happy to be questioned on.
- **Two pages at most.** The Saturday job from 2009 has served you well. Let it rest.

AI is good at trimming and at spotting jargon. Don't let it add anything that didn't happen, and make sure it still sounds like you.

## The interview

Every company does it differently, so ask the recruiter what to expect and what they're looking for. It isn't cheating. They want you to do well, because they're tired of interviewing.

| Round | What they want to know | How to prepare |
| --- | --- | --- |
| **Coding** | Can you think clearly and write tidy code while someone watches? | [Practise](../resources/online-platforms.md#interview-preparation) out loud, with a timer |
| **System design** | Can you handle a vague problem? | Use [the five steps](design-systems.md#the-five-steps-for-next-time), then try [Hello Interview's free guide](https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction) |
| **Past work** | Did you do it, and do you know why it was done that way? | Pick one project and explain each big choice |
| **Behaviour** | What are you like when things go wrong? | Your stories, above |

Ask whether you may use AI in each round. Some companies ban it and some now expect it. If it's allowed, they'll be watching how you check its work. If it isn't, don't.

At this level, **the system design and past work rounds often decide whether they offer you senior or something below it.** Give them at least as much practice as the puzzles.

### Try a few moments

<Scenarios
  done="They're not looking for perfect answers. They're imagining you in a meeting on a bad day."
  items={[
    {
      question: 'System design round: "Design a system for booking appointments." The interviewer looks at you expectantly.',
      options: [
        { answer: 'Draw a load balancer. There’s always a load balancer.', reply: 'You’ve started solving a problem that you haven’t been given yet.' },
        { answer: 'Ask who’s booking, how many there are and what must never go wrong.', senior: true, reply: 'The question is vague on purpose. Finding out what matters is the first thing they’re marking.' },
        { answer: 'Ask questions for 20 minutes, to be thorough.', reply: 'Good instinct, but leave time to design something. Five minutes or so is plenty.' },
      ],
    },
    {
      question: '"Tell me about a time you failed."',
      options: [
        { answer: '"Honestly, I just care too much."', reply: 'Somewhere, an interviewer has just stopped taking notes.' },
        { answer: 'Tell them how somebody else’s mistake ruined your project.', reply: 'They’ll wonder what you say about them afterwards.' },
        { answer: 'Tell them about a real mistake, what it cost and what you do now.', senior: true, reply: 'Everyone senior has one. Being able to talk about it calmly is the answer.' },
      ],
    },
    {
      question: 'You get an offer. It’s a good company, but the title is mid-level.',
      options: [
        { answer: 'Ask what led to that level, and whether it can be looked at again.', senior: true, reply: 'Sometimes one more conversation changes it. If not, you’ll know what was missing, and you can still say yes or no.' },
        { answer: 'Accept. You’ll be promoted in no time.', reply: 'Perhaps! Ask how long that usually takes, and get the answer before you sign.' },
        { answer: 'Turn it down on principle.', reply: 'Titles vary a lot. Compare the work, the pay and the people first. It may be a bigger job with a smaller name.' },
      ],
    },
  ]}
/>

## Interview them back

"Do you have any questions?" is your turn to look for smoke. Ask different people the same thing and compare the answers:

- What would you want me to have changed in six months?
- Tell me about your last incident. What happened afterwards?
- How does a change get to production, and how long does it take?
- How do you decide what *not* to build?
- How do you use AI, and who reviews what it writes?
- Who else is senior here, and what do they do all day?
- When did someone last take two weeks off, and did anyone message them?

If they can't agree on what the job is, you won't be able to do it well.

## Talk about money

It's uncomfortable for a few minutes, and it pays you every month.

- **Look it up first.** Try [Levels.fyi](https://www.levels.fyi/), local salary surveys and people who'll tell you the truth. Pay varies hugely by country and company.
- **Let them name a range.** Try "What's the range for this role?" In some places, they have to tell you.
- **Compare everything.** Salary, bonus, shares, pension, holiday, on-call and how far you have to travel. Treat shares in a start-up as a lottery ticket.
- **Ask once, politely, with a reason.** "I'm excited about this. Based on the scope and similar roles, could you get to X?" Then stop talking.
- **Get it in writing** before you resign. Always.

Patrick McKenzie's [guide to salary negotiation](https://www.kalzumeus.com/2012/01/23/salary-negotiation/) is long, a little dated on the numbers and still well worth your time.

## If it's a no

It'll sting. Interviews are a small, strange sample of what you can do, and sometimes the job went to someone's old colleague.

Write down the questions that you struggled with while you remember them. Ask for feedback, though many companies won't give any. If you keep getting stuck at the same round, practise that one. If the no is a promotion, ask what evidence would change it and when you'll look at it again.

Then have a few days off from it. Rejection plus exhaustion makes a terrible career adviser.

## Your first 90 days

You got it! Now resist the urge to prove yourself by rewriting something.

1. **Weeks 1 to 4: listen.** Meet people, ship something tiny and write down everything that confuses you. You'll only be new once.
2. **Weeks 5 to 8: be useful.** Fix something that annoys everyone. Ask why things are the way they are, and mean it.
3. **Weeks 9 to 12: take something on.** Agree on one problem to own with your manager, then [lead it](lead-a-project.md).

Promoted where you already work? Do the same, and hand over some of your old tasks. Otherwise you'll have two jobs and one salary.

The first few months often feel like you've fooled everyone. You haven't. They checked.

## Get ready

<Checklist counted="ready" done="Go and get it. I'm cheering quietly from this web page.">

- <Check id="role-manager">Told my manager, or a recruiter, what I'm looking for</Check>
- <Check id="role-stories">Written down five stories, including one where I was wrong</Check>
- <Check id="role-numbers">Checked that I can back up every number in them</Check>
- <Check id="role-cv">Asked someone to read my CV for one minute and tell me what I do</Check>
- <Check id="role-design-practice">Practised a system design out loud with another person</Check>
- <Check id="role-advocate">Found someone who'll speak up for me when I'm not in the room</Check>
- <Check id="role-pay">Looked up what the role pays where I live</Check>
- <Check id="role-questions">Chosen three questions to ask them</Check>

</Checklist>

## Next up

Whether you've got the title or you're still working on it, what helps most is what you do in an ordinary week. Last stop: [a routine](routine.md) you can keep.
