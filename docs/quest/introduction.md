---
sidebar_position: 1
description: What a senior software engineer does, how AI is changing the job, and the skills, experience and resources to help you get there.
---

import { Check, Checklist, Skill, SkillCheck, SkillResults } from '@site/src/components/SelfCheck';
import Scenarios from '@site/src/components/Scenarios';

# Introduction

Picture this: you've been coding since [floppy disks](https://en.wikipedia.org/wiki/Floppy_disk) were a thing. You survived Y2K, three JavaScript frameworks and at least one "quick" database migration. Now a chatbot writes your unit tests and calls every idea you have "great".
Yet you're still not rocking the "senior" title, or you have it and are quietly waiting for someone to notice the mistake.

You're in good company. Seniority isn't a prize for years served. It's a mix of skill, judgement and making the people around you better, and all three can be learned.

This app is the map. Choose a skill or two to work on and leave with something to try this week. Bring snacks.

![Geeky guy with coffee in his hand](img/geeky-guy-with-coffee.webp)

## What a senior does

The biggest change isn't how much code you write. It's how big and how blurry a problem someone can hand you before walking away with confidence.

| Level | You're handed | You come back with |
| --- | --- | --- |
| Junior | A well-described task | Working code and good questions |
| Mid-level | A feature | A finished feature, with few surprises |
| Senior | A messy problem | The right solution, its trade-offs and a team that understands it |

Sometimes the right solution is no code at all. Deleting a feature nobody uses is a deeply senior thing to do, and it never pages you at 3am.

How long does it take? Often five to ten years, but titles vary wildly and one company's senior is another's mid-level. Look up the career ladder where you work, then see [Expectations](expectations.md) for what the job looks like day to day.

## The quest

Ten stops, in an order that makes sense if you're starting out. If you're not, jump to the one that makes you slightly nervous.

| Stop | You'll be able to |
| --- | --- |
| 1. **Introduction** | Choose what to work on. You are here |
| 2. [Expectations](expectations.md) | Say what people want from a senior, and show that you do it |
| 3. [Choose a language](choose-language.md) | Stop choosing a language |
| 4. [Master the language](mastery.md) | Tell good code from code that only looks good |
| 5. [Your craft](craft.md) | Take one change from an idea to production |
| 6. [Design a system](design-systems.md) | Turn a vague request into a design that copes with failure |
| 7. [Run it in production](production.md) | Keep a system healthy, and stay calm when it isn't |
| 8. [Lead a project](lead-a-project.md) | Finish something too big to do alone |
| 9. [Land the role](land-the-role.md) | Get the title, here or somewhere else |
| 10. [Routine](routine.md) | Keep getting better without wearing yourself out |

Stops 3 to 5 make you a strong engineer. Stops 6 to 8 are where most of the jump to senior happens, and they're the hardest to learn from a book. Do them at work if you possibly can.

After the last stop, there's [somebody waiting to congratulate you](thats-the-quest.md).

## What AI changes

Typing was never the hard part of the job, and now it's the cheap part. The work hasn't disappeared. It has moved.

| Now cheaper | Now worth more |
| --- | --- |
| First drafts and boilerplate | Knowing what to build, and what not to |
| Trying three approaches | Choosing one and owning the result |
| Finding your way around strange code | Knowing how the whole system fits together |
| Writing tests | Knowing whether they prove anything |
| Opening pull requests | Reviewing them properly |

Look at the right-hand column again. That's a senior's job description.

AI is [an amplifier](https://dora.dev/research/2025/dora-report/): it makes good habits more productive and bad ones much, much faster. So what would you do here?

<Scenarios
  done="See the theme? AI can do a lot of the work. It can't be the one who answers for it."
  items={[
    {
      question: 'An AI agent hands you a 2,000-line pull request. Every test is green.',
      options: [
        { answer: 'Merge it. Green is green.', reply: 'Who wrote the tests? If it was the same agent, it marked its own homework.' },
        { answer: 'Break it into pieces you can review, and check the tests can fail.', senior: true, reply: 'A change nobody can review is a gamble, whoever wrote it. Ask for smaller steps next time and everyone wins.' },
        { answer: 'Ask another AI if it looks good.', reply: 'A handy extra pair of eyes, but it doesn’t know what your customers need. It also won’t be the one on call.' },
      ],
    },
    {
      question: 'A junior teammate ships quickly with AI but can’t explain how their code works.',
      options: [
        { answer: 'Ban AI until they’ve learnt it the hard way.', reply: 'They’ll use it anyway, just more quietly. You’ll have lost the chance to help.' },
        { answer: 'Leave them to it. The tickets are getting done.', reply: 'Until one breaks and nobody knows why. Speed now, archaeology later.' },
        { answer: 'Sit together and have them walk you through a change.', senior: true, reply: 'Explaining it shows you both where the gaps are. The tool can stay; the mystery can’t.' },
      ],
    },
    {
      question: 'Your manager says AI should make the team twice as fast, so the deadline is now half as long.',
      options: [
        { answer: 'Agree, and quietly plan to skip the reviews.', reply: 'You’ll hit the date, then spend the time you saved on incidents.' },
        { answer: 'Show where the time goes, and offer what could fit.', senior: true, reply: 'If coding was never most of the work, faster coding won’t halve it. Bring the breakdown and a smaller scope, and it becomes a choice about priorities.' },
        { answer: 'Explain that AI is overhyped.', reply: 'Perhaps, but now you’re debating technology instead of the deadline.' },
      ],
    },
  ]}
/>

## The skills you need

Nobody has all of these. Skim the list and choose **Work on this** for the two or three you'd most like to improve. You'll get something small to try for each.

<SkillCheck>

### Technical skills

- <Skill id="one-language-known-deeply" name="One language, known deeply" next="Pick a language feature you use every day but couldn't explain. Read its official docs, then explain it to someone.">[Choose one](choose-language.md), then [master it](mastery.md).</Skill>
- <Skill id="fundamentals" name="Fundamentals" next="Find a loop in your own code and work out what happens when the list is a thousand times longer.">[Data structures](../skills/fundamentals/data-structures/intro.md), [algorithms](../skills/fundamentals/algorithms/introduction.md) and [how the web works](../skills/concepts/web/http.md).</Skill>
- <Skill id="code-others-can-change" name="Code others can change" next="Reread something you wrote six months ago. Fix the first thing that confuses you.">Clear names, small pieces and the odd [design pattern](../skills/system-design/design-patterns/introduction.md). Not all 23 at once.</Skill>
- <Skill id="system-design" name="System design" next="Draw the system you work on from memory. The blank spots are your reading list.">[Work through an example](design-systems.md), then learn how the parts [fit together](../skills/system-design/introduction.md), [scale](../skills/system-design/fundamentals/scaling.md) and store data, and [what each choice costs](../senior/architecture/making-trade-offs.md).</Skill>
- <Skill id="testing" name="Testing" next="Take the last bug you fixed and write the test that would have caught it.">Knowing what's worth testing, so you could deploy on a Friday. You won't, but you could.</Skill>
- <Skill id="security" name="Security" next="Read one item from the OWASP Top Ten and check whether your own project is guilty of it.">Validate input, limit access, keep secrets out of Git and know the [OWASP Top Ten](https://owasp.org/www-project-top-ten/).</Skill>

### Delivery skills

- <Skill id="scoping-vague-work" name="Scoping vague work" next="Before you start your next ticket, write one sentence on who it helps and how you'll know it worked.">Find the real problem, [slice it up](../senior/leadership/scoping-vague-work.md) and give an honest estimate.</Skill>
- <Skill id="debugging" name="Debugging" next="On your next bug, write down your theory before you touch any code.">Form a theory, test it, repeat. Changing things at random is a lifestyle, not a method.</Skill>
- <Skill id="improving-old-code" name="Improving old code" next="Pick a file everyone avoids. Add one test and make one small improvement.">Change [what already exists](../senior/evolving-systems/legacy-code.md) safely, and resist the big rewrite.</Skill>
- <Skill id="shipping" name="Shipping and running it" next="Follow one of your changes to production. Find out how you'd know it was broken, and how you'd undo it.">Get it to production, [look after it](production.md) and fix it before your customers kindly point it out.</Skill>
- <Skill id="leading-a-project" name="Leading a project" next="Offer to lead something that takes two people two weeks. Start with one page: the goal, and what you're not doing.">[Get a group to the finish](lead-a-project.md) by sharing the work, spotting trouble early and telling people about it.</Skill>

### AI skills

- <Skill id="working-with-ai" name="Handing work to AI" next="Hand over one dull task that's easy to check. Write down the goal, the limits and how you'll know it worked before you prompt.">Give it clear goals, small steps and as little access as it needs. Keep [secrets out of it](https://genai.owasp.org/llm-top-10/).</Skill>
- <Skill id="checking-its-work" name="Checking AI's work" next="Take some AI-written code and explain every line. Rewrite whatever you can't defend.">Treat it as code from a confident stranger. If you ship it, it's yours.</Skill>
- <Skill id="staying-sharp" name="Staying sharp" next="Solve one problem this week without AI. Then ask it for a review and see what you missed.">You can't review what you don't understand, so don't hand over all the thinking.</Skill>

### People skills

They're called soft skills, presumably by someone who has never had to tell a stakeholder "no".

- <Skill id="writing" name="Writing and explaining" next="Write your next pull request description for someone who has never seen the project.">[Design docs](../senior/leadership/design-docs.md), pull requests and trade-offs that make sense to people who don't code.</Skill>
- <Skill id="reviewing-code" name="Reviewing code" next="In your next review, say which comments must be fixed and which are just your taste.">Be kind, be specific and separate "this will break" from "I'd have named it differently".</Skill>
- <Skill id="mentoring" name="Mentoring" next="Next time someone asks for help, ask what they've tried before you offer an answer.">Help people [find the answer](../senior/leadership/growing-engineers.md) rather than handing it over. [Being mentored](mastery.md#mentorship) counts too.</Skill>
- <Skill id="disagreeing-well" name="Disagreeing well" next="In your next disagreement, sum up the other side until they say 'yes, exactly'.">[Make your case](../senior/leadership/influence-without-authority.md), listen, then back the team's decision, even when it's tabs.</Skill>
- <Skill id="knowing-the-business" name="Knowing the business" next="Watch a real customer use your product, or spend an hour reading support tickets.">Who uses your software, how it makes money and what happens when it stops.</Skill>

### Self-care skills

These are the ones I skipped. I put work first for years and ignored the migraines, the aching back and the exhaustion until I burnt out.
I'm still recovering, so take this as notes from a fellow traveller, not expert advice. The full story is in [My Body Was Screaming. I Did Not Listen](https://curiousprogrammer.dev/blog/my-body-was-screaming-i-did-not-listen).

- <Skill id="noticing-the-signs" name="Noticing the signs" next="Write down how you feel at the end of each day this week, then look for a pattern.">Drained on days off, often sick, foggy, losing interest in things you loved. Those are alerts. Don't mute them.</Skill>
- <Skill id="looking-after-your-body" name="Looking after your body" next="Put one walk in your calendar and treat it like a meeting with someone important.">Water, food, movement and sleep. You only get one production environment, and there's no rollback.</Skill>
- <Skill id="setting-boundaries" name="Setting boundaries" next="Choose a finishing time for this week, tell your team and stick to it.">Decide when work ends, protect your focus and ask what comes off your plate when something new lands on it.</Skill>
- <Skill id="settling-for-good-enough" name="Settling for good enough" next="Decide what 'done' means before you start your next task. Stop when you get there.">If you wouldn't expect it of a teammate, don't expect it of yourself. That includes keeping up with a machine.</Skill>
- <Skill id="asking-for-help" name="Asking for help" next="Tell one person you trust how you're really doing.">Start with one person: a friend, a manager, a coach, a doctor or a therapist. You wouldn't debug production alone for years either.</Skill>

### Your next step

<SkillResults />

</SkillCheck>

## The experience that counts

Ten years of experience and one year repeated ten times look identical on a CV. The difference is what you've been through and what you took from it.

Tick off what you've done, and collect the rest along the way:

<Checklist counted="collected" done="That's the full set. Go and help someone else collect theirs.">

- <Check id="did-owned-project">Owned a project from vague idea to production</Check>
- <Check id="did-long-term-owner">Looked after something long enough to regret your own decisions</Check>
- <Check id="did-fixed-incident">Helped fix a production incident, then helped stop it happening again</Check>
- <Check id="did-improved-legacy">Improved legacy code without rewriting everything</Check>
- <Check id="did-challenged-design">Written a design that others challenged and made better</Check>
- <Check id="did-made-trade-off">Made a trade-off you could defend, such as speed over polish</Check>
- <Check id="did-cross-team">Worked with product, design or support to solve a customer's problem</Check>
- <Check id="did-helped-someone">Helped someone else do something they couldn't do before</Check>
- <Check id="did-caught-ai">Caught an AI being confidently wrong before your customers did</Check>
- <Check id="did-been-wrong">Been properly wrong about something, and said so</Check>

</Checklist>

Not getting these chances? Ask for them. "I'd like to lead the next small project" is a perfectly good sentence, and your manager may not know you're interested.
If the answer is always no, that's useful information too.

Side projects and open source are great practice, but they aren't compulsory. Plenty of excellent seniors close the laptop at five and go outside, where the graphics are amazing.

## Turning it into a title

Skills get you ready. These get you noticed:

1. **Get a second opinion.** Ask someone you trust which skills they'd choose for you. The surprises are the interesting part.
2. **Learn it, then use it.** Apply what you read that same week. Unused knowledge has the shelf life of an avocado.
3. **Ask better questions.** "What's one thing I could have done better?" gets far better answers than "any feedback?"
4. **Write down your wins.** Keep a [brag document](https://jvns.ca/blog/brag-documents/) with what you did and what changed because of it. Lines of code are free now; outcomes aren't. You won't remember in December what you fixed in March.
5. **Talk about the title.** Ask your manager what's missing and what evidence would close the gap. Hoping to be noticed isn't a career strategy.
6. **Know when to move on.** If there's no room to grow where you are, the title may be waiting somewhere else.

When you're ready to go for it, [Land the role](land-the-role.md) covers stories, interviews and offers.

Come back every few months and choose again. In between, a [routine](routine.md) you can keep up beats a heroic weekend.

## Resources for the road

Start with one. Buying six books and reading none is a separate hobby.

| If you want to... | Try |
| --- | --- |
| See the whole landscape | [roadmap.sh](https://roadmap.sh/) |
| Become a better all-round engineer | *The Pragmatic Programmer* by David Thomas and Andrew Hunt |
| Keep code simple | *A Philosophy of Software Design* by John Ousterhout |
| Tame legacy code | *Working Effectively with Legacy Code* by Michael Feathers |
| Understand data and distributed systems | *Designing Data-Intensive Applications* by Martin Kleppmann and Chris Riccomini |
| Keep systems running | [Google's SRE books](https://sre.google/books/), free to read online |
| Get more out of coding agents | [Agentic Engineering Patterns](https://simonwillison.net/guides/agentic-engineering-patterns/) by Simon Willison |
| Give better code reviews | [Google's code review guide](https://google.github.io/eng-practices/review/) |
| Navigate your career | *The Software Engineer's Guidebook* by Gergely Orosz |
| Peek at what comes after senior | [StaffEng](https://staffeng.com/) |

Still hungry? There are more [books](../resources/books.md), [online platforms](../resources/online-platforms.md), [videos](../resources/videos.md) and [conferences](../resources/conferences.md).
People are a resource too, so find a meetup, a Discord or a colleague who enjoys explaining things. They're often delighted to be asked.

## How to know you're there

No trumpet sounds, sadly. The signs are quieter. Tick the ones you recognise:

<Checklist counted="spotted" done="You're there. Imagine a trumpet.">

- <Check id="sign-problems">People bring you problems, not just tasks.</Check>
- <Check id="sign-why">You ask "why are we building this?" before "how?"</Check>
- <Check id="sign-depends">You say "it depends" and can explain what it depends on.</Check>
- <Check id="sign-dont-know">You say "I don't know" without breaking into a sweat.</Check>
- <Check id="sign-explain">You can explain everything you ship, including the parts you didn't type.</Check>
- <Check id="sign-boring">You pick the boring technology on purpose.</Check>
- <Check id="sign-holiday">Your team does fine when you're on holiday, partly because of what you set up.</Check>

</Checklist>

If you do most of these already, you may be a senior without the badge. If you do them and still feel like a fraud, welcome to the club. Impostor syndrome doesn't check job titles.

## Where to go next

- **Keep going on the quest:** [Expectations](expectations.md) is next, with some awkward situations to practise on.
- **Learn how things work:** start with [system design](../skills/system-design/introduction.md) in Skills.
- **Practise the judgement calls:** head to [Senior](../senior/introduction.md), for when you know the skills and the answer is still "it depends".

:::tip[Leave the map better than you found it]

Spotted a mistake or something missing? [Contribute on GitHub](https://github.com/cbillowes/tungstensaurus). Teaching something is one of the best ways to find out whether you understand it.

:::

May your bugs be few, your builds be green and your meetings be emails. Happy coding!
