---
sidebar_position: 2
description: Read each other's changes before they go live. You have time for one comment, so find the problem that matters.
cover: /img/practices/code-review.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import Scenarios from '@site/src/components/Scenarios';
import { reviewIt } from '@site/src/components/Concepts/practices';

# Code review

Somebody else reads your change before it goes live, and you read theirs.

![A tailor holding up a teal jacket, with an eyebrow raised at one loose glowing thread](/img/practices/code-review.webp)

## The idea

It catches bugs, although fewer than you'd hope. It also means that **at least two people understand every change**, so nobody has to cancel a holiday. And it's how a team slowly agrees on what "good" looks like.

The hard part is seeing what matters, because the small things are so much easier to see:

<Demo {...reviewIt} />

## What to look at, in order

1. **Should we do this at all?** Does it solve the problem, and is it in the right place?
2. **What could go wrong?** Permissions, money, lost data, two people at once, a million rows.
3. **What's missing?** The removed check, the error nobody handles, the test for the edge.
4. **Will I understand it in a year?** Names and structure.
5. **Commas.** Let a formatter and a linter do this. They don't get tired, and nobody takes it personally.

If the answer to the first one is no, stop there. Don't correct the spelling in a house that you're about to take down.

## Asking for a review

- **Keep it small.** Ten lines get ten comments. A thousand lines get "looks good to me".
- **Say why.** What's the problem, what did you choose, and where are you unsure?
- **Read it yourself first.** You'll find the `console.log`.
- **Don't mix.** Tidying up in one change and new behaviour in another, or the reader has to guess which is which.

```text
Check that the invoice belongs to you

Anyone who was logged in could open any invoice by changing
the number in the address. Now they get a 404.

I'm not sure about the admin page. Should support staff see them all?
```

## Giving one

- **Be quick.** A decent review today beats a perfect one on Thursday. Someone's waiting.
- **Say how much it matters.** "Must fix", "suggestion" or "just curious". Otherwise, they'll guess, and they'll guess "must fix".
- **Ask when you're not sure.** "What happens if this is empty?" is kinder than "this is wrong", and sometimes you're the one who's wrong.
- **Talk about the code.** Not "you always forget", but "this can be empty".
- **Say what's good.** People repeat it.
- **Approve it when it's better than before.** It doesn't have to be how you'd have done it.

## Watch out for

- **Arguing in comments.** After three rounds, call each other. Write down what you agreed.
- **One person who reviews everything.** That's a queue with a name. Spread it around, juniors included, because reading is how they learn.
- **Reviews as an exam.** If people are afraid of them, they'll send fewer and bigger changes, and that's the opposite of what you want.
- **Finding big problems late.** If the whole approach is wrong, the review was a week too late. Talk before the code, or write a short [design doc](../../senior/leadership/design-docs.md).

## What would you do?

<Scenarios
  done="Look for what would hurt, be kind about it, and be quick."
  items={[
    {
      question: 'You’re asked to review 2,300 changed lines. It’s 4pm, and they’d like to release tomorrow.',
      options: [
        { answer: 'Skim it and approve. They’re usually careful.', reply: 'Then your name is on it as well, and neither of you has read it.' },
        { answer: 'Ask for a walk through it, and split off what can go on its own.', senior: true, reply: 'Twenty minutes together tells you where the risky part is. Read that properly, and let the boring parts go separately.' },
        { answer: 'Say no. It’s too big.', reply: 'True, and not much help at 4pm. Help them out today, and agree on smaller changes for next time.' },
      ],
    },
    {
      question: 'A junior colleague’s change works, but you would have done it completely differently.',
      options: [
        { answer: 'Rewrite it for them.', reply: 'The code gets better and the colleague doesn’t.' },
        { answer: 'Approve it, and mention the other way as something to think about.', senior: true, reply: 'If it’s clear, correct and easy to change, then it’s only a matter of taste. If it isn’t, say what would go wrong, not what you prefer.' },
        { answer: 'Leave 25 comments, so that they learn.', reply: 'They’ll learn not to ask you.' },
      ],
    },
    {
      question: 'An AI reviewer left 14 comments on your change. Two look serious.',
      options: [
        { answer: 'Fix all 14, to be safe.', reply: 'Some of them are wrong. You may well add a bug to make a robot happy.' },
        { answer: 'Check the two, use what’s true, and close the rest with a reason.', senior: true, reply: 'It’s a fast first reader who doesn’t know your system. Then turn down whatever it’s too noisy about, before people stop reading it.' },
        { answer: 'Ignore it. It doesn’t know our code.', reply: 'It doesn’t. But it also reads line 1,900 as carefully as line 1.' },
      ],
    },
  ]}
/>

## With AI

Writing code got a lot faster. Reading it didn't, so reviews are now where the work piles up.

- **If you send it, it's yours.** "The AI wrote that part" isn't an answer to a question. Read it and understand it before you ask anyone else to.
- **Let AI go first.** It finds typos, forgotten cases and leftovers, so that people can think about the rest.
- **It rarely asks "should we?"** It reviews the change that's there, and not the one that ought to be. That's still your job.
- **Neat isn't the same as right.** We used to spot trouble because it looked messy. Generated code always looks tidy, so look harder at what it *does*.
- **Keep a person on anything that would hurt:** logins, money, personal data and deleting things.

## Try it

Look at your last ten review comments. How many were about something that could go wrong, and how many could a tool have made? Then set up the tool.

Google's [guide to code review](https://google.github.io/eng-practices/review/) is short and sensible. [Conventional Comments](https://conventionalcomments.org) is a simple way to show how much each comment matters.
