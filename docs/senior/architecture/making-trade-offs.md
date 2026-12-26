---
sidebar_position: 1
description: How to compare technical options, decide how much care a decision deserves and record it in an architecture decision record.
---

# Making trade-offs

Every option has a cost. If you can't name the cost of the one you prefer, you haven't finished looking at it.

## The situation

Your product needs search. It has 200,000 records in PostgreSQL, and customers are complaining that they can't find anything. One teammate wants Elasticsearch, because it's built for this. Another wants to use the database you already have. Both are right, and the meeting has been going for an hour.

## Your options

| Option | Good when | What it costs you |
| --- | --- | --- |
| PostgreSQL full-text search | The data is modest and the search needs are simple | Less control over relevance, and search shares resources with everything else |
| A dedicated search engine | Search is central to the product, or needs typo tolerance, facets and tuning | Another system to run, and an index that can drift from the database |
| A hosted search service | You need good search soon and have nobody to run it | A monthly bill, customer data leaving your systems and a supplier to depend on |

## How to choose

**Agree on what matters before you compare.** "Which is better?" has no answer. "Which gets us useful results this quarter, with nobody new on call?" does. Pick the three or four things that matter most and put them in order.

**Ask how hard it is to undo.** Spend your time where mistakes are expensive.

- *Easy to undo:* a library behind one module, an internal naming choice. Decide today.
- *Hard to undo:* a public API, a data model, a primary database, a programming language. Slow down, write it up and try it out first.

**Test the biggest unknown.** A day spent running 50 real customer searches against PostgreSQL will settle more than another meeting.

**Default to what you already run.** With 200,000 records, I'd start with PostgreSQL and hide it behind a small search module. That buys time to learn what customers search for, and the module gives you one place to change later. Write down what would make you switch.

## Write it down

An architecture decision record (ADR) is a short file kept with the code. It's for the person who will ask "why on earth did they do this?", who is often you.

```md
# 12. Use PostgreSQL for product search

Status: accepted, 2026-03-04

## Context
Customers can't find products by partial name. We have 200,000 records
and nobody available to run another data store.

## Decision
Use PostgreSQL full-text search, behind the search module.

## Consequences
- Nothing new to operate, and results are never out of date.
- No typo tolerance. Support will hear about it.
- Revisit if searches take over 300 ms at p95, or if typos turn out to
  cause most of the failed searches.
```

The consequences are the valuable part, and they should include the bad ones. When a decision changes, write a new record that replaces the old one, so the history survives.

## What goes wrong

- **Deciding first, comparing second.** If the table was written to make one column win, everyone can tell.
- **Comparing against perfection.** The question isn't whether an option has problems. It's whether you prefer them to the other option's problems.
- **Planning for imaginary scale.** Designing for 100 times the traffic is expensive if you never get there. Know your next limit and what you'd do about it.
- **Not deciding.** Leaving it open is a decision too, and it's usually the one nobody would have picked.

## Questions to ask

- What happens if we do nothing for six months?
- What would have to be true for the other option to be the right one?
- Who gets paged when this breaks?
- How would we know we chose wrong, and what would it cost to change?

## Try it this week

Find a decision your team made in the last year that people still ask about. Write the ADR for it now, including the options you turned down. If nobody can remember why, that's your argument for writing the next one.

## Read more

- [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) by Michael Nygard, the post that started ADRs
- [ADR templates and tools](https://adr.github.io/)
- [Choose Boring Technology](https://mcfunley.com/choose-boring-technology) by Dan McKinley, on the cost of each new thing you run
