---
sidebar_position: 2
description: When to split a service out of a monolith, how to find the right boundary and how to avoid a distributed monolith.
---

# Service boundaries

Splitting a system is easy. Splitting it in a place you won't regret is the hard part.

## The situation

Your online shop is one application, worked on by four teams. Releases wait for each other, the tests take 40 minutes and a bug in the reporting code took down the checkout last month. Leadership has heard that microservices fix this.

## Your options

| Option | Good when | What it costs you |
| --- | --- | --- |
| Tidy up the monolith | The pain is slow tests or a messy release process | Discipline, because nothing stops people crossing the lines |
| Modular monolith | You want clear ownership, but still like simple deployments and transactions | Effort to enforce the boundaries, and everyone still releases together |
| Split out one service | One part has different needs for scale, security or release pace | Network failures, eventual consistency and one more thing to run |
| Microservices throughout | Many teams need to release independently, and the platform to support them exists | A great deal of tooling, and debugging across services |

## How to choose

Start with the pain, not the architecture. In this story there are three different problems:

- **Slow tests** might need faster tests.
- **Releases that wait** might need feature flags and smaller changes.
- **Reporting taking down checkout** is a real case for isolation. Running reports as a separate process against a read replica may be enough.

A service earns its place when it needs to be **released, scaled, secured or owned separately**. "The code is messy" isn't on that list. Messy code with a network in the middle is still messy, and now it times out.

### Finding the line

- **Follow the language.** To the catalogue, a "product" is a description and photos. To the warehouse, it's a size and a shelf. Where a word changes meaning, there's often a boundary. Domain-driven design calls each side a [bounded context](https://martinfowler.com/bliki/BoundedContext.html).
- **Look at what changes together.** If most features touch both sides of your line, it's in the wrong place. Your Git history will tell you.
- **Give each piece of data one owner.** Others can ask for it or keep a copy, but only one service changes it.
- **Match the teams.** A service shared by three teams belongs to nobody.

Build the boundary as a module first. If it's still in the right place after a few months of real changes, pulling it out is mostly plumbing. If it moved, you've saved yourself a lot of trouble.

## What goes wrong

- **The distributed monolith.** Services that have to be released together give you the costs of both designs and the benefits of neither.
- **The shared database.** Two services writing to the same tables aren't separate. Every schema change is now a negotiation.
- **One service per noun.** Splitting by table (customer service, order service, address service) means every feature crosses all of them. Split by what the business does instead.
- **Lost transactions.** "Take payment and reserve stock" was one commit. Now half of it can fail, so you need retries, [idempotency](../../skills/concepts/key-concepts/idempotency.md) and a way to undo.

## Questions to ask

- Which problem goes away if we split this, and is there a cheaper way to fix it?
- Can this service do something useful while the others are down?
- Which team will own it, including at 3am?
- What used to be a transaction, and what happens now when half of it fails?

## Try it this week

Take the last ten features your team shipped and note which parts of the system each one touched. Parts that always appear together belong together. Parts that never do are your candidates for a boundary.

## Read more

- [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html) by Martin Fowler
- [Conway's Law](https://www.melconway.com/Home/Conways_Law.html), from Melvin Conway himself, on why systems end up shaped like the organisations that build them
- [Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html), for when you have to update data and tell another service about it
