---
title: Elastic computing
sidebar_position: 2
description: Rent more computer when you're busy, and none when you aren't. Compare the bill for functions with the bill for servers.
cover: /img/concepts/elastic-computing.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { bill } from '@site/src/components/Concepts/scale';

# Elastic computing

Use as much computer as you need right now, and give it back afterwards.

![A friendly ghost dressed as a waiter, carrying a glowing cup on a silver tray](/img/concepts/elastic-computing.webp)

## The idea

You used to buy servers for your busiest day, and then watch them do nothing for the other 364. In the cloud you can rent for the hour, the minute or the request.

**Serverless** goes furthest. You bring the code, somebody else brings the server, and when nobody calls, nothing runs and you pay close to nothing. Like the waiter in the picture, the server is there. You just can't see it.

So is it cheaper? That depends on how busy you are:

<Demo {...bill} />

## Four words from the brochure

| Word | What it means | When you need it |
| --- | --- | --- |
| **Elastic** | Grows and shrinks with the work | Your busy hours are much busier than your quiet ones |
| **Serverless** | You never see the machine | Bursts, small jobs, small teams |
| **Hybrid** | Your own machines and a cloud | A law, a factory or a very expensive machine that you already own |
| **Edge** | Close to the user or the device | The trip takes too long, or the connection comes and goes |

For the choice between servers, containers and functions, there's a small quiz on the [computing](../../system-design/fundamentals/computing.md) page.

## Being elastic takes some manners

Your code will be started and stopped without much warning, so:

- **Start quickly.** Every second you need to wake up is one that somebody waits.
- **Keep nothing on the machine.** It'll be gone.
- **Finish what you're doing** when you're told to stop, and don't start anything new.
- **Expect to be called twice.** Many triggers promise "at least once". See [idempotency](../key-concepts/idempotency.md).

## Watch out for

- **Your code scales, and your database doesn't.** A thousand functions open a thousand connections, and the database lies down. Put a connection pool in between.
- **No upper limit.** A loop that calls itself is also a customer. Set a maximum, and an alert on the bill.
- **Cold starts where people can feel them.** Keep one or two warm for the pages that matter.
- **Elastic in one direction.** Check that it shrinks again. The provider won't remind you.

## With AI

Running your own model is where elastic gets hard. GPUs are expensive when idle and slow to wake, because the model has to be loaded first. That's why most teams begin with somebody else's, and pay for what they use.

It's good at bills, though. Give it last month's, sorted by size, and ask what looks odd. Then check, because it can't know which of those was on purpose.

## Try it

Find something you run that's asleep most of the day. What does it cost each month, and what would it cost by the request?
