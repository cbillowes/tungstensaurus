---
title: Big data
sidebar_position: 8
description: Too much for one machine, or so they say. Answer the same question while reading 625 times less.
cover: /img/concepts/big-data.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { readLess } from '@site/src/components/Concepts/scale';

# Big data

More data than one machine can sensibly deal with. That's more than most people think.

![An old prospector with a pan full of grey pebbles, holding up one tiny glowing nugget](/img/concepts/big-data.webp)

## The idea

Your application's database is good at small questions: show order 7. Analysts ask big ones: how did orders change over five years, for each country? That means reading a lot to find a little.

The obvious answer is more machines. The better answer is to read less:

<Demo {...readLess} />

That's why there are special databases for this, such as BigQuery, Snowflake, ClickHouse and DuckDB. They store columns together, squeeze them small and skip what they don't need.

## Do you have big data?

| How much | What to use |
| --- | --- |
| Fits in memory | A script, or a spreadsheet if nobody's watching |
| Fits on a disk | Your database, or DuckDB on a laptop |
| Terabytes, asked every day | A data warehouse |
| More than that, always arriving | A team, a budget and tools such as Spark or Flink |

Most companies are in the first two rows, and have a tool for the last one.

## Now or tonight?

**Batch** collects everything and works through it at once, such as every night. It's simple, and if it fails you run it again. **Streaming** deals with each thing as it arrives. It's fresher, and harder: things turn up late, twice or in the wrong order.

Ask what someone would *do* with the answer five minutes sooner. If they look at it on Monday, tonight is fine.

## Getting it there

Copy data out of your application, clean it, and put it where people can ask questions. Usually you load it first and clean it afterwards, with SQL that lives in Git and has tests. It's called **ELT**, and it means you can fix a mistake and run it again.

## Watch out for

- **Reports on the live database.** One big question at noon, and nobody can pay.
- **Numbers without an owner.** Three dashboards, three totals, one very long meeting. Write down what "active customer" means.
- **Data that changes shape.** Someone renames a column, and the report shows zero for a month. Check what comes in.
- **Keeping it all, just in case.** You pay for it, and you have to protect it. You also have to find it when somebody asks you to delete theirs.

## With AI

You can ask questions in plain language now and get SQL back. It'll run, too. Whether it's *right* depends on whether it knows that `status = 4` means refunded. Describe your tables, give it a few good examples, and check the total against a number you trust.

And if you're preparing data for AI, all of the above still applies. A model that learns from a mess learns the mess.

## Try it

Take the slowest report you have and find out how much it reads, and how much of that it uses. Most warehouses tell you after each query, right next to the price.
