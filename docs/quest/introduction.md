---
sidebar_position: 1
description: What a senior software engineer does, the skills and experience you need to become one, and the resources to help you get there.
---

import { Check, Checklist, Skill, SkillCheck, SkillResults } from '@site/src/components/SelfCheck';

# Introduction

Picture this: you've been coding since [floppy disks](https://en.wikipedia.org/wiki/Floppy_disk) were a thing. You survived Y2K, three JavaScript frameworks and at least one "quick" database migration.
Yet you're still not rocking the "senior" title, or you have it and are quietly waiting for someone to notice the mistake.

You're in good company. Seniority isn't a prize for years served. It's a mix of skill, judgement and the ability to make the people around you better, and all three can be learned.

This page is the map: what the job is, what to learn, which experience counts and how to know when you've arrived. Join me on the quest. Bring snacks.

![Geeky guy with coffee in his hand](img/geeky-guy-with-coffee.webp)

## What a senior does

The biggest change isn't how much code you write. It's how big and how blurry a problem someone can hand you before walking away with confidence.

| Level | You're handed | You come back with |
| --- | --- | --- |
| Junior | A well-described task | Working code and good questions |
| Mid-level | A feature | A finished feature, with few surprises |
| Senior | A messy problem | The right solution, its trade-offs and a team that understands it |

Sometimes the right solution is no code at all. Deleting a feature nobody uses is a deeply senior thing to do, and it never pages you at 3am.

Titles vary wildly, so one company's senior is another's mid-level. Look up the career ladder where you work to see what yours expects.
For the full list of what people will want from you, see [Expectations](expectations.md).

## The skills you need

You don't need to master all of this. Aim to be solid across the board and properly good at a few things.

Rate yourself as you read. Be honest: there's no pass mark, and [your results](#your-results) are just for you.

<SkillCheck>

### Technical skills

- <Skill id="one-language-known-deeply">One language, known deeply.</Skill> [Choose one](choose-language.md), then [master it](mastery.md). The second is much easier once you know what to look for.
- <Skill id="fundamentals">Fundamentals.</Skill> Know your [data structures](../skills/fundamentals/data-structures/intro.md) and [algorithms](../skills/fundamentals/algorithms/searching.md) well enough to spot the loop inside a loop inside a loop.
- <Skill id="code-others-can-change">Code others can change.</Skill> Clear names, small pieces and sensible [design patterns](../skills/system-design/design-patterns/introduction.md). Using all 23 patterns in one project is a cry for help.
- <Skill id="system-design">System design.</Skill> Learn how the parts [fit together](../skills/system-design/introduction.md), how they [scale](../skills/system-design/fundamentals/scaling.md) and how they [stay up](../skills/system-design/fundamentals/reliability.md).
- <Skill id="data">Data.</Skill> Model it, query it, index it and migrate it without holding your breath. Code gets rewritten; data hangs around forever.
- <Skill id="testing">Testing.</Skill> Know what's worth testing and at which level. The goal is to deploy on a Friday without fear, even if you choose not to.
- <Skill id="security">Security.</Skill> Validate input, limit access, keep secrets out of Git and get to know the [OWASP Top Ten](https://owasp.org/www-project-top-ten/).

### Delivery skills

- <Skill id="debugging">Debugging.</Skill> Form a theory, test it, repeat. Changing things at random until it works is a lifestyle, not a method.
- <Skill id="shipping">Shipping.</Skill> Understand the road from your laptop to production: version control, CI/CD, [infrastructure](../skills/practices/iac.md), feature flags and rollbacks.
- <Skill id="running-what-you-build">Running what you build.</Skill> Logs, metrics, traces and alerts help you find the problem before your customers kindly point it out.
- <Skill id="breaking-work-down">Breaking work down.</Skill> Slice big projects into small pieces that are useful on their own.
- <Skill id="estimating-honestly">Estimating honestly.</Skill> Give a range, say what could go wrong and speak up early when it does.
- <Skill id="working-with-ai">Working with AI.</Skill> Let it speed you up, but review its work as you would a confident stranger's. If you ship it, it's yours.

### People skills

They're called soft skills, presumably by someone who has never had to tell a stakeholder "no".

- <Skill id="writing">Writing.</Skill> Design docs, decision records and clear pull requests keep working while you sleep.
- <Skill id="explaining">Explaining.</Skill> Describe a technical trade-off to someone who doesn't code, without making either of you cry.
- <Skill id="reviewing-code">Reviewing code.</Skill> Be kind, be specific and separate "this will break" from "I'd have named it differently".
- <Skill id="mentoring">Mentoring.</Skill> Help people find the answer rather than handing it over. [Being mentored](mastery.md#mentorship) counts too.
- <Skill id="disagreeing-well">Disagreeing well.</Skill> Make your case, listen, then back the team's decision, even when it's tabs.
- <Skill id="knowing-the-business">Knowing the business.</Skill> Learn who uses your software, how it makes money and what happens when it stops.

### Self-care skills

These are the ones I skipped. I put work first for years and ignored the migraines, the aching back and the exhaustion until I burnt out.
I'm still recovering, so take this as notes from a fellow traveller, not expert advice. The full story is in [My Body Was Screaming. I Did Not Listen](https://curiousprogrammer.dev/blog/my-body-was-screaming-i-did-not-listen).

- <Skill id="noticing-the-signs">Noticing the signs.</Skill> Feeling drained on days off, getting sick often, foggy thinking and losing interest in things you loved are all alerts. Don't mute them.
- <Skill id="looking-after-your-body">Looking after your body.</Skill> Drink water, eat well, move often and put the screens away at night. You only get one production environment, and there's no rollback.
- <Skill id="expecting-less-of-yourself">Expecting less of yourself.</Skill> You don't need all the answers. If you wouldn't expect it of a teammate, don't expect it of yourself.
- <Skill id="settling-for-good-enough">Settling for good enough.</Skill> Perfectionism will happily eat all the time you give it. Done beats pixel-perfect.
- <Skill id="giving-your-passion-a-direction">Giving your passion a direction.</Skill> Drive without a destination just burns fuel. Know what you're working towards, and let some ideas stay ideas.
- <Skill id="protecting-your-focus">Protecting your focus.</Skill> Lots of small wins feel great while the big task sits in the back of your mind, draining the battery. Block out time for it, without meetings or messages.
- <Skill id="pushing-back">Pushing back.</Skill> When "no" isn't an option, ask what the priority is, what the trade-offs are and what can be deferred or delegated.
- <Skill id="setting-boundaries">Setting boundaries.</Skill> Decide when work ends and what has to come off your plate before something new goes on. Then tell people, because nobody can respect a limit they can't see.
- <Skill id="being-more-than-your-job">Being more than your job.</Skill> Make time for the people and things that have nothing to do with work. They're not a side project.
- <Skill id="making-room-for-change">Making room for change.</Skill> New teams, new jobs and teammates leaving all take energy. Allow yourself time to adjust.
- <Skill id="going-at-a-human-pace">Going at a human pace.</Skill> AI got faster; you're still a person. Keep pull requests small, space them out and don't fill every minute you save with more work.
- <Skill id="asking-for-help">Asking for help.</Skill> Start with one person: a friend, a manager, a coach, a doctor or a therapist. You wouldn't debug production alone for years either.
- <Skill id="being-kind-to-yourself">Being kind to yourself.</Skill> Forgive the mistakes and celebrate the small wins. Some days, showing up is the win.

If that looks like a lot, pick one. You don't have to do self-care perfectly either.

### Your results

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
- <Check id="did-been-wrong">Been properly wrong about something, and said so</Check>

</Checklist>

Not getting these chances? Ask for them. "I'd like to lead the next small project" is a perfectly good sentence, and your manager may not know you're interested.
If the answer is always no, that's useful information too.

Side projects and open source are great practice, but they aren't compulsory. Plenty of excellent seniors close the laptop at five and go outside, where the graphics are amazing.

## Your action plan

1. **Find your gaps.** Rate yourself against [the skills above](#the-skills-you-need), then ask someone you trust to do the same. The differences are the interesting part.
2. **Pick one or two.** Not nine. Choose what would help most in the work you're already doing.
3. **Learn it, then use it.** Read a chapter, then apply it that week. Knowledge you don't use has the shelf life of an avocado.
4. **Ask for feedback.** Try "what's one thing I could have done better?" It gets far better answers than "any feedback?"
5. **Write down your wins.** Keep a [brag document](https://jvns.ca/blog/brag-documents/) with what you did and what changed because of it. You won't remember in December what you fixed in March.
6. **Talk about the title.** Ask your manager what's missing and what evidence would close the gap. Hoping to be noticed isn't a career strategy.
7. **Repeat every few months.** Your gaps will move. That's the point.

Small and steady wins here, so build a [routine](routine.md) you can keep up. Rest is part of the plan, and so are the [self-care skills](#self-care-skills): burnout has never improved anyone's architecture.

## Resources for the road

Start with one. Buying six books and reading none is a separate hobby.

| If you want to... | Try |
| --- | --- |
| See the whole landscape | [roadmap.sh](https://roadmap.sh/) |
| Become a better all-round engineer | *The Pragmatic Programmer* by David Thomas and Andrew Hunt |
| Keep code simple | *A Philosophy of Software Design* by John Ousterhout |
| Tame legacy code | *Working Effectively with Legacy Code* by Michael Feathers |
| Understand data and distributed systems | *Designing Data-Intensive Applications* by Martin Kleppmann |
| Keep systems running | [Google's SRE books](https://sre.google/books/), free to read online |
| Give better code reviews | [Google's code review guide](https://google.github.io/eng-practices/review/) |
| Navigate your career | *The Software Engineer's Guidebook* by Gergely Orosz |
| Peek at what comes after senior | [StaffEng](https://staffeng.com/) |

There's plenty more in the [books](../resources/books.md), [online platforms](../resources/online-platforms.md), [videos](../resources/videos.md) and [conferences](../resources/conferences.md) sections.
People are a resource too, so find a meetup, a Discord or a colleague who enjoys explaining things. They're often delighted to be asked.

## How to know you're there

No trumpet sounds, sadly. The signs are quieter. Tick the ones you recognise:

<Checklist counted="spotted" done="You're there. Imagine a trumpet.">

- <Check id="sign-problems">People bring you problems, not just tasks.</Check>
- <Check id="sign-why">You ask "why are we building this?" before "how?"</Check>
- <Check id="sign-depends">You say "it depends" and can explain what it depends on.</Check>
- <Check id="sign-dont-know">You say "I don't know" without breaking into a sweat.</Check>
- <Check id="sign-boring">You pick the boring technology on purpose.</Check>
- <Check id="sign-holiday">Your team does fine when you're on holiday, partly because of what you set up.</Check>

</Checklist>

If you do most of these already, you may be a senior without the badge. If you do them and still feel like a fraud, welcome to the club. Impostor syndrome doesn't check job titles.

## Where to go next

1. **Quest:** you are here. Carry on to [Expectations](expectations.md), then [choose a language](choose-language.md), [master it](mastery.md), hone [your craft](craft.md) and settle into a [routine](routine.md).
2. **Skills:** the training ground. [System design](../skills/system-design/introduction.md) is a good place to start.
3. **Senior:** [judgement calls](../senior/introduction.md) about architecture, live systems and people, for when you know the skills and the answer is still "it depends".
4. **Resources:** the [library](../resources/books.md), minus the shushing.

:::tip[Leave the map better than you found it]

Spotted a mistake or something missing? [Contribute on GitHub](https://github.com/cbillowes/tungstensaurus). Teaching something is one of the best ways to find out whether you understand it.

:::

May your bugs be few, your builds be green and your meetings be emails. Happy coding!
