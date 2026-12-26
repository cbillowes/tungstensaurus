---
description: One object, shared by everybody. Handy, famous and a common reason for tests that fail on Thursdays. See it happen.
cover: /img/patterns/singleton.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { singleton } from '@site/src/components/Patterns/creational';

# Singleton

Make sure there's **only one** of something, and let everybody reach it.

![A smug ginger cat with a crown and a cape, on a throne](/img/patterns/singleton.webp)

## The idea

It makes two promises: there's exactly one, and you can get to it from anywhere. The first is often useful. The second is where the trouble starts, because "from anywhere" is a polite way to say **global variable**.

## Example

In JavaScript, a module is only loaded once, so this is all it takes:

```js
// settings.js
export const settings = { currency: 'EUR' };
```

Everyone who imports it gets the same object. Other languages need more ceremony, usually a private constructor and a `getInstance()` method.

<Demo {...singleton} />

## Good for

- Things with no state to argue about, such as a logger
- Things that really are expensive or limited, such as a pool of database connections

## Watch out for

- **Hidden dependencies.** A function that quietly uses a singleton looks as if it needs nothing.
- **Tests that affect each other.** They pass alone and fail together, or only when the wind is from the east.
- **"Only one" that isn't.** Run your app on three servers and you have three. If there must truly be one of something, that's a job for a database.
- **Creating it twice.** If two threads ask for the first time at the same moment, each may get its own. Languages with threads need extra care here.

## What to do instead

Make one when the app starts, and pass it to whoever needs it. You still have one. You can also see who uses it, and a test can bring its own. That's [dependency inversion](../../solid-principles/dip.md).

## With AI

AI reaches for a shared object because it makes the code in front of it short. It can't see the test that will fail next month. If you keep global state out of your codebase, write that down in its instructions, because it's a hard habit to spot one small pull request at a time.

## Try it

Run your tests in a random order. Most test runners have a setting for it. If something breaks, somebody left the lights on.
