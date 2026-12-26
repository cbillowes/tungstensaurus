---
sidebar_position: 3
description: Several things happening at once, and all of them wanting the same pot. Get two cooks stuck forever, then find the one rule that prevents it.
cover: /img/concepts/concurrency.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { kitchen } from '@site/src/components/Concepts/everyday';

# Concurrency

Several things are going on at the same time, and sooner or later they'll want the same thing.

![Two cooks glaring at each other: one holds a pot, the other holds its lid, and neither lets go](/img/concepts/concurrency.webp)

## The idea

Your code reads as if it's alone in the world. It isn't. Two people press the button in the same second, a job starts while the last one is still running, and three copies of your service do everything three times.

There are two classic ways for this to go wrong:

- **A race:** the result depends on who's first. The [concurrent programming](../../paradigms/concurrent.md) page lets you lose money with one.
- **A deadlock:** everyone's waiting for someone else, forever. Do that one here:

<Demo {...kitchen} />

## Ways to stay out of trouble

Start at the top. The further down you go, the more you have to be careful.

| Way | How it works |
| --- | --- |
| **Don't share** | Each task has its own data, and you combine the results at the end |
| **Don't change it** | If nobody can change it, everybody can read it |
| **Take turns** | Put the work in a queue, and let one worker do it |
| **Let the database decide** | A unique constraint, or one `UPDATE` that checks and changes at once |
| **Check before saving** | "Save this if it's still version 7." If it isn't, try again. Known as optimistic locking |
| **Lock it** | Everyone else waits. Hold as few locks as you can, for as short as you can, in the same order |

## Example

Most races in web applications look like this: read, think, write.

```sql
-- Two people read "1 left" at the same moment, and both of them write 0
SELECT stock FROM products WHERE id = 7;
UPDATE products SET stock = 0 WHERE id = 7;

-- One step. The second person changes 0 rows, and you tell them it's sold out
UPDATE products SET stock = stock - 1 WHERE id = 7 AND stock > 0;
```

## Watch out for

- **"It's never happened."** At one request a minute, it won't. At a thousand a second, it's Tuesday.
- **Locks inside one server.** They do nothing about the other two servers.
- **Holding a lock while you call someone.** If that service takes a minute, so does everyone in the queue.
- **Scheduled jobs that overlap.** What happens when the five-minute job takes six?

## With AI

AI writes the version that works for one user, and so do its tests. Ask: "What happens if two of these run at the same time?" It usually knows the answer. It just wasn't asked.

You may also be the shared pot yourself. Two agents editing the same files is a race, too, so give each its own branch or worktree.

## Try it

Find a place in your code that reads a value, decides something and then writes it. Open two browser windows and press both buttons as fast as you can.
