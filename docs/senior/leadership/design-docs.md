---
sidebar_position: 1
description: When a design doc is worth writing, what to put in it and how to get useful feedback instead of silence or endless debate.
---

# Design docs

A design doc is the cheapest place to be wrong. Changing a paragraph takes a minute. Changing a system takes a quarter.

## The situation

You're about to add file uploads. It touches storage, security, the mobile app and the bill. Three teams have opinions, one of them on another continent. You could start coding this afternoon.

## Your options

| Option | Good when | What it costs you |
| --- | --- | --- |
| Just build it | It's small and easy to undo | Rework, if you guessed wrong |
| Build a quick prototype | You don't know whether it can work | Time, and the temptation to ship it |
| Write one page | A few people need to agree on the direction | An hour or two |
| Write a full design doc | It crosses teams, or it's costly to reverse | Days, plus everyone's reading time |

## How to choose

Write one when **other people need to agree**, when it's **hard to undo** or when you **can't explain it clearly yet**. That last one is the best reason. Skip it when there's only one sensible way to do it.

Uploads tick the first two boxes, so spend a day on it. Two to four pages is plenty:

1. **Problem.** Who has it, and how do you know? Leave the solution out for now.
2. **Goals and non-goals.** "We won't support video" saves an entire meeting.
3. **Proposal.** One diagram, the main flow and what happens when things fail.
4. **Alternatives.** What you turned down and why. Be fair to them.
5. **Risks and open questions.** What worries you, and what you'd like help with.
6. **Rollout.** How it goes live, how you'll know it works and how you'd turn it off.

### Getting real feedback

- **Talk to the likely critics first.** A ten-minute chat before you share it beats a surprise in the comments.
- **Ask specific questions.** "Is a 15-minute link expiry too short for mobile?" gets answers. "Thoughts?" gets a thumbs up.
- **Name the decider and the date.** Without both, a doc stays open forever.
- **Move long threads to a call.** After about three replies, talk, then write down what you agreed.

You don't have to accept every comment. You do have to answer it.

## What goes wrong

- **Writing it after the code.** Then it's documentation. Useful, but nobody can change your mind.
- **Hiding the doubts.** If you leave out the weak spot, a reviewer will find it, and wonder what else you left out.
- **Too much detail.** Class names and field lists will be wrong by Tuesday. Stick to what's expensive to change.
- **Waiting for everyone to agree.** You need people to be heard and a decision to be made. Unanimous joy is optional.

## Questions to ask

- What decision do I need from the reader?
- What would make this design the wrong one?
- Who will have to run it, support it or pay for it, and have they seen it?

## Try it this week

Take your next medium-sized task and write only the problem, the non-goals and two alternatives. Give it 30 minutes. If you can't think of a second alternative, ask someone who'd do it differently.

## Read more

- [Design Docs at Google](https://www.industrialempathy.com/posts/design-docs-at-google/) by Malte Ubl
- [Making trade-offs](../architecture/making-trade-offs.md), for recording the decision once it's made
