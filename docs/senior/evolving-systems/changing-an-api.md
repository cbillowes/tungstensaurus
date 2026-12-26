---
sidebar_position: 4
description: How to change an API that other people depend on, when to version it and how to retire the old one without breaking trust.
---

# Changing an API

Your code is yours to change. Your API belongs partly to everyone who has built on it.

## The situation

Your API returns `"price": 19.99`. You're about to sell in several currencies, so you want `"price": { "amount": 1999, "currency": "EUR" }`. Around 300 customers use the API. Some of them integrated years ago, through an agency that no longer exists.

## Your options

| Option | Good when | What it costs you |
| --- | --- | --- |
| Add a new field next to the old one | The old value can still be correct | A slightly cluttered response |
| Release a new version | The change is large or the old shape can't work any more | Two versions to run, test and document |
| Translate old versions at the edge | You make breaking changes regularly | Machinery that has to be built and looked after |
| Change it and tell everyone | You control every caller and can update them all | Trust, if you turn out to be wrong about that |

## How to choose

**Add, don't change.** Here you can return `price` as it is and add `price_details` with the amount and currency. Nobody breaks, and new customers get what they need. It isn't beautiful, but your customers don't read your response for its beauty.

There's one catch: the old field still has to be *true*. If an order is in yen, a client reading `price` may assume it's euros. If you can't keep the old field honest, you need a new version or a rule, such as only sending other currencies to customers who have opted in.

**Know what counts as breaking.** Removing or renaming a field obviously does. So can these:

- Making an optional input required
- Adding a new value to a list of statuses
- Changing the default sort order or page size
- Returning an error where you used to return an empty list

[Hyrum's Law](https://www.hyrumslaw.com/) says that with enough users, somebody will depend on everything your API does, whether or not you promised it.

### Retiring the old version

1. **Measure it.** Log which customers use the old field or version. You can't retire what you can't see. If the response always includes the field, you can't tell who reads it, which is one reason to use versions for bigger changes.
2. **Announce it** with a date, a reason and a migration guide with examples.
3. **Contact the ones who are left.** People don't read changelogs. Talk to them directly, starting with the biggest.
4. **Rehearse the ending.** Switch it off for a few minutes at an announced time. It finds the people who missed every email.
5. **Turn it off** when you said you would, or when the usage tells you it's safe.

## What goes wrong

- **Versioning too eagerly.** Every version is something you'll support for years. Save them for changes you can't make by adding.
- **Exposing your database.** If your API mirrors your tables, every refactor is a breaking change. Design the response for the reader.
- **Treating internal APIs as free to change.** Other teams have deadlines too. They're just easier to shout across the room to.
- **A deadline that keeps moving.** Extend it three times and nobody will believe the fourth.

## Questions to ask

- Who calls this, and how do we know?
- Can we do this by adding something?
- What will an old client do with the new response? Has anyone tried it?
- What do customers get out of moving, apart from more work?

## Try it this week

Pick one endpoint and find out who called it in the last 30 days. If you can't, add the logging. It's the first step of every future change.

## Read more

- [APIs as infrastructure](https://stripe.com/blog/api-versioning), on how Stripe keeps old versions working
- [The Sunset header](https://www.rfc-editor.org/rfc/rfc8594.html), a standard way to say when an endpoint is going away
- [Zero-downtime migrations](zero-downtime-migrations.md), the same approach applied to data
