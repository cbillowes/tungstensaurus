---
title: The Turing test
sidebar_position: 9
description: Can you tell whether you're talking to a machine? Meet a therapist from 1966, then look behind the curtain.
cover: /img/concepts/turing-test.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { eliza } from '@site/src/components/Concepts/everyday';

# The Turing test

If you can't tell that it's a machine, does it matter that it is?

![A robot in a trench coat, hat and very fake moustache, holding a coffee and hoping nobody asks](/img/concepts/turing-test.webp)

## The idea

In 1950, Alan Turing wanted to ask whether machines can think, and noticed that nobody could agree on what thinking is. So he [swapped the question for a game](https://doi.org/10.1093/mind/LIX.236.433).

A judge chats by text with a person and a machine, without knowing which is which. If the judge can't reliably tell them apart, the machine has done well. He called it the **imitation game**.

## It's easier than it sounds

In 1966, Joseph Weizenbaum wrote ELIZA, a program that played a therapist. It had no idea what anyone was saying. People told it their secrets anyway. This is a tiny version, in the same spirit:

<Demo {...eliza} />

We're very quick to see a mind where there's only a good sentence. That's worth remembering, because the sentences have improved.

## So, has it been passed?

In a [study from 2025](https://arxiv.org/abs/2503.23674), people had five-minute chats with a person and a machine. A language model that had been told to play a character was picked as the human 73% of the time, which is more often than the actual humans.

So machines can do it, at least for five minutes. What it *proves* is another matter:

- **It tests whether something seems human,** not whether it's right, useful or honest.
- **It rewards pretending.** A machine that answers a hard sum immediately gives itself away, so a good player makes mistakes.
- **It says nothing about understanding.** People have been arguing about that ever since, and they're not finished.

## Why should you care?

You'll have to judge machines at work, and "it sounds good" is the Turing test all over again. Ask better questions:

| Instead of | Ask |
| --- | --- |
| Does it sound right? | Is it right? How would we notice if it weren't? |
| Did the demo impress us? | How does it do on 50 real examples, including the nasty ones? |
| Is it as good as a person? | At which task, how often, and what happens when it's wrong? |

A set of examples with good answers is called an **eval**. It's a test suite for something that doesn't answer the same way twice, and writing a good one is quickly becoming a senior skill.

## Watch out for

- **Trusting confidence.** It's a style, not a measurement.
- **Letting a bot pretend.** Tell people when they're talking to a machine. It's fair, and in many places it's the law.
- **"Are you sure?"** Many models will change a right answer if you look doubtful. So will some colleagues.

## Try it

Pick something you use AI for, and write down ten questions you know the answers to. Run them, and count. Now you have an eval, and an opinion that's worth something in a meeting.
