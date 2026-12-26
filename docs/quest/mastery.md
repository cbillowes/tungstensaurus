---
sidebar_position: 4
description: How to master a programming language on the way to senior, with flashcards to find your gaps, ways to practise, and how to use AI without forgetting how to think.
---

import Flashcards from '@site/src/components/Flashcards';
import Scenarios from '@site/src/components/Scenarios';
import { Check, Checklist } from '@site/src/components/SelfCheck';

# Master the language

You've [chosen a language](choose-language.md). You can write a loop, call an API and exit Vim on the second attempt. Now what?

Mastery isn't knowing every feature by heart. Nobody does, and the people who claim to are no fun at parties. It's understanding the language well enough to predict what code will do, notice when it's wrong and explain why.

AI can write the code for you now. That makes this part matter more, because somebody has to know whether it's any good.

![An old wizard with a flaming staff and a well-thumbed book under one arm](img/wizard.webp)

## What mastery looks like

| | Comfortable | Mastered |
| --- | --- | --- |
| **Writing code** | It works | It works, and the next person can change it |
| **Bugs** | You change things until it stops | You have a theory, and you test it |
| **Libraries** | You know which one to install | You know when you don't need one |
| **Errors** | You search for the message | You know what the message is trying to say |
| **AI's code** | It looks right | You know why it's right, or where it isn't |

You don't need the right-hand column for everything. Aim for the parts you use every week.

## Find your gaps

Answer each card in your head, or out loud if you live with patient people. Then check. The cards work for almost any language, so think about yours.

<Flashcards />

"I'd recognise it if I saw it" counts as **Not yet**. Recognising an answer and remembering it are different skills, and only one of them helps in an incident.

## Learn it so it stays

Pick one gap. Just one. "Get better at Python" is a wish; "explain how generators work, and use one at work by Friday" is a goal.

Then go round this loop:

1. **Read a little.** Start with the official docs. They're usually better than their reputation, and more up to date than that blog post from 2017.
2. **Predict.** Before you run an example, say what it will do. Being wrong is the useful bit.
3. **Break it.** Change something and see what happens. Remove the line that "has to be there".
4. **Use it.** Put it in real code within the week, before it evaporates.
5. **Explain it.** Tell a teammate, a blog or a rubber duck. The part where you start waving your hands is the part to reread.

Come back to it a few days later and try to [remember it before you look](https://www.learningscientists.org/retrieval-practice). It feels harder than rereading because it's working.

<details>
<summary>Want to make your own flashcards?</summary>

They're great for things you keep looking up. [Anki](https://apps.ankiweb.net/) is free on computers and Android, and shows you each card just before you'd forget it.

- **Understand it first.** Memorising something you don't understand is just storage.
- **One idea per card.** If the answer has bullet points, it's several cards.
- **Use your own code.** The bug that ruined your Tuesday is more memorable than `foo` and `bar`.
- **Write them yourself.** AI can make 200 in a minute, and you'll review none of them.
- **Delete the dull ones.** Nobody's marking this.

For the full theory, see SuperMemo's [20 rules](https://supermemo.guru/wiki/20_rules_of_knowledge_formulation).

</details>

## Learn with AI, brain switched on

AI is the most patient tutor you'll ever have. It's also very happy to do your homework.

In [one small study](https://www.anthropic.com/research/AI-assistance-coding-skills) by Anthropic, who make an AI themselves, developers learning a new library with AI scored 50% on a quiz straight afterwards. Those who coded by hand scored 67%. How people used it mattered: the ones who asked it to explain things did better than the ones who handed over the work.

| Instead of | Try |
| --- | --- |
| "Write this for me" | "Give me a hint, not the answer" |
| "Fix this error" | "Here's my theory about this error. What am I missing?" |
| "Explain closures" | "Quiz me on closures, one question at a time" |
| "Is this good?" | "What would an expert in this language change, and why?" |

It will sometimes be wrong in a lovely, confident tone, so check anything important against the docs or by running it. When you're not trying to learn, let it type the boring bits with a clear conscience.

What would you do here?

<Scenarios
  done="The pattern: do the thinking first, then let AI argue with it."
  items={[
    {
      question: 'You’re learning your language’s async features. Your first attempt hangs forever.',
      options: [
        { answer: 'Paste it into AI and use the fixed version.', reply: 'It runs, and you’ve learnt how to paste. The next one will hang too.' },
        { answer: 'Refuse all help. Suffering builds character.', reply: 'Some struggle helps you learn. Four hours of it mostly builds resentment.' },
        { answer: 'Spend 20 minutes on a theory, then ask AI to poke holes in it.', senior: true, reply: 'You did the thinking, so the explanation has something to stick to.' },
      ],
    },
    {
      question: 'AI solves your problem with a language feature you’ve never seen.',
      options: [
        { answer: 'Look it up, try it on its own and then decide whether to keep it.', senior: true, reply: 'Free lesson! And if it’s too clever for your team, now you can say why.' },
        { answer: 'Ship it. The tests pass.', reply: 'You now own code you can’t read. That’s fine until it isn’t, and that will be on a Friday.' },
        { answer: 'Rewrite it with something you already know.', reply: 'Safe, but you’ve walked past the most interesting thing you’ll see all day.' },
      ],
    },
    {
      question: 'The AI tools are down for the day and you feel oddly helpless.',
      options: [
        { answer: 'Take a very long lunch.', reply: 'Tempting, and lunch is important. The helpless feeling will still be there tomorrow, though.' },
        { answer: 'Work without them and write down where you get stuck.', senior: true, reply: 'That list is the most honest skills assessment you’ll ever get, and it was free.' },
        { answer: 'Sign up for a second AI tool as a backup.', reply: 'Sensible for the team. It doesn’t help with the part that worried you.' },
      ],
    },
  ]}
/>

## Practise on something real

Tutorials are like watching someone else at the gym. At some point you have to lift something. Choose by what you'd like to get better at:

| To get better at | Do this |
| --- | --- |
| Everyday fluency | Work through a few [Exercism](https://exercism.org/) exercises, then read how other people solved them |
| Reading code | Pick a library you use and find out how one function works |
| Debugging | Take the next bug nobody wants |
| How things work underneath | [Build a tiny version](https://github.com/codecrafters-io/build-your-own-x) of something you use, such as Git or a web server |
| Working with strangers' code | Fix something small in open source, starting with a [good first issue](https://goodfirstissue.dev/) |
| Looking after software | Build something one real person uses, then keep it running for six months |

Your day job is the best practice of all. It comes with real users, real consequences and a salary, so ask for the ticket that stretches you.

Puzzle sites such as LeetCode are handy for [interviews](../resources/online-platforms.md#interview-preparation) and problem-solving. Certificates can help where employers ask for them. Neither shows that you can look after a system, so don't collect them instead of experience.

## Mentorship

Other people have already made your next ten mistakes. It's cheaper to ask.

### Find a mentor

You don't need a wise elder on a mountain, or to ask anyone "will you be my mentor?" That's a big question to spring on someone by the coffee machine. Start smaller:

- **Ask one specific question.** "How would you have split up this pull request?" beats "any advice?"
- **Say what you've tried.** It saves them time and shows you've done [your part](https://jvns.ca/blog/good-questions/).
- **Tell them how it went.** People love finding out that their advice worked. That's usually how one question turns into a mentor.
- **Have several.** One for code, one for careers, one for telling you to go home.

Nobody at work? Try a local meetup or your language's online community. There are paid mentoring sites too, but the free options are a good place to start.

### Be a mentor

You only need to be a few steps ahead. You may even be better at it than the expert, because you still remember what was confusing.

- **Ask before you answer.** "What have you tried?" is often all it takes.
- **Leave the keyboard alone.** Sit on your hands if you must.
- **Share your disasters.** They're more useful than your highlights, and funnier.

It's also one of the quickest ways to find holes in your own knowledge. There's more in [growing other engineers](../senior/leadership/growing-engineers.md).

### Get useful feedback

AI can review your code all day, but it won't tell you that your pull requests make people sigh. For that you need humans.

Ask for one thing at a time: "What's one thing that would make my code easier to review?" Then say thank you, even if you need a short walk first.

## Feeling stuck?

It happens to everyone. Open the one that sounds like you.

<details>
<summary>"I follow the tutorial, then can't do it on my own."</summary>

Close it and rebuild the same thing from memory, peeking only when you're properly stuck. Then add one feature the tutorial didn't have.

</details>

<details>
<summary>"I've been doing this for years and I've stopped improving."</summary>

You've probably become good at a small set of problems. Go somewhere uncomfortable: an unfamiliar part of the system, a profiler, or a [second language](choose-language.md#when-to-learn-another-one) that disagrees with your first.

</details>

<details>
<summary>"I can't keep up with everything new."</summary>

Nobody can. Follow your language's release notes and one or two people you trust, and let the rest go by. If something really matters, you'll hear about it at least three more times.

</details>

<details>
<summary>"I don't have time."</summary>

Then use the time you're already spending. Learn one thing from each ticket: look up the bit you'd normally copy, or read the function you'd normally skip. Work is allowed to be where you learn your work.

</details>

<details>
<summary>"I'm just tired."</summary>

Then rest. That isn't falling behind; nothing sticks to an exhausted brain. If a weekend doesn't touch it, have a look at the [self-care skills](introduction.md#self-care-skills).

</details>

## Signs it's working

Tick what's true, and come back in a few months for the rest:

<Checklist counted="spotted" done="That's mastery. Suspiciously quiet, isn't it?">

- <Check id="mastery-predict">I can usually predict what code will do before I run it</Check>
- <Check id="mastery-debug">I've tracked down a bug with a debugger or profiler, not just print statements and hope</Check>
- <Check id="mastery-source">I've read a library's source code to answer a question</Check>
- <Check id="mastery-simpler">I've replaced something clever with something simple</Check>
- <Check id="mastery-reject-ai">I've turned down AI's suggestion and could say exactly why</Check>
- <Check id="mastery-solo">I can still solve a problem without AI, even if I'd rather not</Check>
- <Check id="mastery-taught">I've taught someone a part of the language</Check>
- <Check id="mastery-weakness">I can say what my language is bad at without getting defensive</Check>

</Checklist>

Keep a note of what you learnt and what it changed, too. It's encouraging on a bad day, and very handy when you're [making the case for a promotion](expectations.md#turn-expectations-into-a-promotion).

## Next up

A language is one tool. Senior engineers are valued for what they build with it and how they work with everyone else, so next it's [your craft](craft.md). After that, a [routine](routine.md) will help you keep it all going.
