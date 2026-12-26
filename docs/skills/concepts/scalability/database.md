---
title: Databases at scale
sidebar_position: 6
description: Copies, slices and the choice you can't easily undo. Split your orders over four databases and see who does all the work.
cover: /img/concepts/databases-at-scale.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { shards } from '@site/src/components/Concepts/scale';

# Databases at scale

You can add ten more servers by lunch. The database is the one that takes some thought.

![A pastry chef with a sliced cake on a plate, looking at it doubtfully, with the knife still in her hand](/img/concepts/databases-at-scale.webp)

## The idea

Copies of your application don't know anything, so it doesn't matter which one answers. A database knows everything, and it has to agree with itself. So take it slowly, and stop as soon as it's fast enough:

1. **Ask better questions.** Add the index, and fix the query in a loop. This is nearly always enough.
2. **Move old things out.** Nobody has opened an order from 2014 since 2014.
3. **Get a bigger one.** They come in astonishing sizes.
4. **Add copies for reading.** The writing still goes to one.
5. **Split it.** Now each database has some of the data. That's **sharding**.

The last step is the cake. You can cut it in many ways, but you can't uncut it:

<Demo {...shards} />

What you split by is called the **shard key**. Choose the one that's in nearly all your queries and spreads the work evenly. For software that companies buy, it's often the company.

## A copy is always a little late

A read copy hears about a change slightly after it happened. So someone changes their name, the page reloads from a copy, and it's still the old one. They change it again. Then they write to you.

The usual fix: for a few seconds after somebody writes, read *their* data from the main one.

## What sharding takes away

| Before | After |
| --- | --- |
| `JOIN` anything | Only within one shard |
| One transaction | Several, and a plan for when half of them fail |
| `count(*)` | Ask everyone, then add it up |
| Numbers that count 1, 2, 3 | IDs that don't need to ask anybody, such as UUIDs |
| One migration | One for each shard, and some way to know which are done |

Some databases do the splitting for you, such as CockroachDB, Vitess (for MySQL) and Citus (for PostgreSQL). You still have to choose the key.

## Watch out for

- **Partitioning isn't sharding.** It cuts a table into pieces inside *one* database. It's much easier, so try it first.
- **One enormous customer.** Spread evenly by customer, and one of them is half your business. Make it possible to move them.
- **Too many connections.** Often it's not the queries. A connection pooler is a small fix for a big problem.

## With AI

It's a good partner for step 1. Paste the query, the table and the plan from `EXPLAIN ANALYZE`, and ask what it would try. Then measure, with as much data as you have in production.

Leave step 5 to people who'll still be there next year. It's hard to undo, and it depends on where your business is going, which isn't in the schema.

## Try it

Find your slowest frequent query, and look at its plan. If it says it reads the whole table to find one row, you've just saved yourself four databases.

[Use The Index, Luke](https://use-the-index-luke.com/) is the best free thing to read about it.
