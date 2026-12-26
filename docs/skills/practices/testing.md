---
sidebar_position: 1
description: Find out that it's broken before your customers do. Put a bug in the code on purpose, and see which tests notice.
cover: /img/practices/testing.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import Scenarios from '@site/src/components/Scenarios';
import { breakIt } from '@site/src/components/Concepts/practices';

# Testing

Check that your code does what it should, automatically, every time somebody changes it.

![A toy tester in a crash helmet and goggles, about to tap a worried tin robot with a rubber mallet](/img/practices/testing.webp)

## The idea

A test isn't there to prove that the code works today. You could see that by trying it. It's there for the Tuesday in eight months when someone changes a line that has nothing to do with it, or so they think.

So a good test does one thing: **it goes red when something that matters breaks**, and stays green when it doesn't. Try some:

<Demo {...breakIt} />

## Which kind?

| Kind | What it checks | How many |
| --- | --- | --- |
| **Unit** | One piece of logic, in milliseconds | Many |
| **Integration** | That your parts fit together, such as your code with a real database | Some |
| **End to end** | A whole journey, in a real browser | A few, for whatever pays the bills |
| **By hand** | Whether it makes any sense to a person | Every new feature, before someone else does it |

This is often drawn as a pyramid. Don't argue about its exact shape. Ask which test is the cheapest one that would catch the bug you're afraid of.

## Example

Test **what it does**, not how it does it:

```js
import test from 'node:test';
import assert from 'node:assert/strict';

const shipping = (total) => (total >= 50 ? 0 : 5);

test('orders of 50 or more ship free', () => {
  assert.equal(shipping(49.99), 5);
  assert.equal(shipping(50), 0);
});
```

The name is a rule that somebody in the business would recognise. You can rewrite the whole function, and the test doesn't mind.

## What to test first

1. **What would hurt.** Money, permissions, and anything that deletes.
2. **The edges.** Nothing, one, exactly the limit, one more, and a name with an apostrophe.
3. **Every bug you fix.** Write the test first and watch it fail. It won't come back without you knowing.

Some people write the test before *all* their code. It's called **test-driven development**. It's a lovely way to find out what you want before you build it, and you don't have to do it every time.

## Watch out for

- **Tests that fail now and then.** After the third false alarm, nobody believes the real one. Fix them or delete them.
- **Faking everything.** If you replace the database, the network and the clock with pretend ones, you're testing how well you pretend.
- **Chasing 100% coverage.** Coverage tells you which lines *ran*. It doesn't tell you whether anyone checked the result.
- **Tests that break when you tidy up.** They're holding on to how it works, not to what it does.

## What would you do?

<Scenarios
  done="Test what would hurt, keep it quick, and believe it when it's red."
  items={[
    {
      question: 'One test fails about once in ten runs. The team’s habit is to press “run again”.',
      options: [
        { answer: 'Keep pressing. It passes in the end.', reply: 'So will a real bug that happens once in ten times. You’ve taught everyone to ignore it.' },
        { answer: 'Take it out of the way today, and find out why this week.', senior: true, reply: 'It stops blocking people, and it has an owner and a date. Look for time, order and shared data first. Now and then, the test is right, and the bug is in the product.' },
        { answer: 'Make the pipeline retry it three times.', reply: 'It’s the same habit, but now nobody sees it.' },
      ],
    },
    {
      question: 'You have to change a 900-line function that has no tests.',
      options: [
        { answer: 'Write tests for all of it first.', reply: 'Noble. See you in three weeks.' },
        { answer: 'Write a few that record what it does now, around the part you’ll change.', senior: true, reply: 'You don’t need to know whether it’s right yet, only whether you’ve changed it. There’s more in the page about legacy code.' },
        { answer: 'Change it carefully.', reply: 'Everyone who ever broke it was being careful.' },
      ],
    },
    {
      question: 'AI wrote your feature and 40 tests for it. They’re all green.',
      options: [
        { answer: 'Forty tests! Ship it.', reply: 'It marked its own homework. Did you see any of them fail?' },
        { answer: 'Read their names, then break the code and see what happens.', senior: true, reply: 'If the names don’t sound like your rules, they’re testing something else. If you break it and they stay green, they’re decoration. Keep the eight that matter.' },
        { answer: 'Ask for 40 more.', reply: 'You’ll have 80 tests that agree with each other.' },
      ],
    },
  ]}
/>

## With AI

AI writes tests quickly and without sighing, which is more than most of us can say. You decide what "correct" is.

- **Give it the rules, not only the code.** "Orders of 50 or more ship free" gets you a better test than "write tests for this file".
- **Ask what you forgot.** It's very good at thinking of strange input.
- **Watch what it changes when a test fails.** It may "fix" the test, or skip it. Tell it not to, and look at the test files in the diff anyway.
- **Give an agent tests that it can run.** It'll find many of its own mistakes. Without them, it can only tell you that it's confident.

## Try it

Pick a function that matters and change a `<` to a `<=`. Run the tests. Still green? You've just found the next test to write. [Stryker](https://stryker-mutator.io) does this for you all day long, and it's called **mutation testing**.

For more, read [the practical test pyramid](https://martinfowler.com/articles/practical-test-pyramid.html), and [legacy code](../../senior/evolving-systems/legacy-code.md) for when there's nothing to start from.
