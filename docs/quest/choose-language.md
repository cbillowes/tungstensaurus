---
sidebar_position: 3
description: How to choose a programming language to know deeply, what AI changes about the choice, and when to learn a second one.
---

import LanguagePicker from '@site/src/components/LanguagePicker';
import { Check, Checklist } from '@site/src/components/SelfCheck';

# Choose a language

Ask ten developers which language to learn and you'll get twelve answers and a small fire.

Here's the calmer version: seniors aren't hired for picking the right language. They're valued for knowing one well enough to solve hard problems in it, and most of that knowledge comes with you to the next one.

**Already using a language at work? That's your answer.** Real problems, real users and people to ask will teach you more than a fresh start. Skip ahead and [master it](mastery.md).

![Wizard kid](img/wizard-kid.webp)

## What do you want to build?

<LanguagePicker />

Still stuck? Choose Python or TypeScript and start today. Both are widely used, easy to find help for and hard to regret.

Whatever you choose, learn some [SQL](https://sqlbolt.com/) too. Languages come and go, but there's always a database.

## Does AI change the answer?

A little. AI will happily write in any language, including ones you can't read. That's the problem.

- **You still need one you know deeply.** It's how you notice that the tidy, confident code in front of you is wrong.
- **Popular languages have a head start.** There's more public code to learn from, so AI tends to be better at them. Check its work harder in the quieter ones.
- **Types are more useful than ever.** A compiler checks AI's code as it checks yours, and [catches some mistakes before you do](https://blog.github.com/ai-and-ml/llms/why-ai-is-pushing-developers-toward-typed-languages/). It won't notice if you've built the wrong thing.
- **A second language is cheaper to pick up.** Ask AI to explain unfamiliar code by comparing it with a language you know. Then write some yourself, or it won't stick.

## Before you commit

Try your choice for a weekend and build something small. Then see how many of these are true:

<Checklist counted="true" done="Stop reading and go and build something.">

- <Check id="lang-jobs">Companies I'd like to work for use it</Check>
- <Check id="lang-help">I know where to get help: a colleague, a community or good docs</Check>
- <Check id="lang-libraries">It has well-kept libraries for what I want to build</Check>
- <Check id="lang-runs">It runs where I need it to</Check>
- <Check id="lang-enjoy">I'd happily open it again on Monday</Check>

</Checklist>

Three or more is plenty. The last one counts double, because you'll be spending a lot of time together.

## How languages differ

You don't need this to choose, but it explains most of the arguments you'll overhear.

| The question | One answer | The other answer |
| --- | --- | --- |
| When are types checked? | **Static:** before the code runs, as in Java, Go and Rust | **Dynamic:** while it runs, as in Python, Ruby and Clojure |
| Do you have to write the types? | **Explicit:** yes, spell them out | **Inferred:** the compiler works most of them out, as in Kotlin and Swift |
| What happens when types don't match? | **Strong:** an error. Python won't add `"1"` to `1` | **Weak:** it improvises. JavaScript says `"11"` |
| When do two types count as the same? | **Nominal:** when the name matches, as in Java and C# | **Structural:** when the shape matches, as in TypeScript |

Most languages mix these, and people disagree about where "strong" begins. Languages also nudge you towards different ways of organising code, which is what the [paradigms](../skills/paradigms/introduction.md) pages are for.

## When to learn another one

Not yet, if you're still looking up how loops work in the first. Once you're comfortable, a second language is one of the quickest ways to become a better engineer.

Choose one that disagrees with your first:

- **Yours is dynamic?** Try Go, Kotlin or TypeScript and let the compiler argue with you.
- **Yours is object-oriented?** Try Clojure and see how far you get with functions and plain data.
- **Yours tidies up memory for you?** Try Rust and find out what it's been doing behind your back.

[Exercism](https://exercism.org/) has free exercises for all of them. Sometimes the best thing you'll bring home is a new way to use your first language.

At work, a new language is a team decision. Somebody has to hire for it, support it and fix it at 3am. That's a [trade-off to talk through](../senior/architecture/making-trade-offs.md), not a surprise for Monday's pull request.

## Next up

You've chosen. Resist the urge to choose again next week, and go and [master it](mastery.md).
