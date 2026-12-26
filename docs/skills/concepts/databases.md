---
sidebar_position: 5
description: The part of your system that remembers. Crash halfway through a payment, with and without a transaction.
cover: /img/concepts/databases.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { transfer } from '@site/src/components/Concepts/everyday';

# Databases

A place to keep things, so that you can find them again and they're still right.

![A squirrel in spectacles hugging a cabinet of little drawers, with sorted, glowing acorns](/img/concepts/databases.webp)

## The idea

You could keep it all in a file. Then two people save at the same time, the power goes out halfway, and someone wants every order over 100 from May. By the time you've solved all that, you've written a database, and not a very good one.

The most valuable thing it does is a **transaction**: several changes that all happen, or none of them do.

<Demo {...transfer} />

You'll see this described as **ACID**: all or nothing (atomic), your rules still hold (consistent), people don't get in each other's way (isolated), and once it's saved, it's saved (durable).

## Which kind?

| Kind | Good at | For example |
| --- | --- | --- |
| **Relational** | Nearly everything | PostgreSQL, MySQL, SQLite |
| **Document** | Things you always read and write as a whole | MongoDB |
| **Key-value** | One question, answered very quickly | Redis, DynamoDB |
| **Column** | [Big questions](scalability/big-data.md) over many rows | ClickHouse, BigQuery |
| **Graph** | Who knows someone who knows someone | Neo4j |
| **Search** | Text, typos and "did you mean" | Elasticsearch, OpenSearch |
| **Vector** | Finding things with a similar meaning | pgvector, Qdrant |

Not sure? Use PostgreSQL. It does the first job very well and most of the others well enough, and you'll only have one thing to back up. Every extra database needs a reason, and someone who gets up for it.

## Indexes

An index is like the one at the back of a book. Without it, you read every page. With it, you go straight there. It makes reading faster, and writing a little slower, because the index has to be updated as well.

```sql
CREATE INDEX orders_by_customer ON orders (customer_id, created_at);

EXPLAIN ANALYZE
SELECT * FROM orders WHERE customer_id = 7 ORDER BY created_at DESC LIMIT 10;
```

`EXPLAIN ANALYZE` tells you what the database really did. Learn to read it, and you'll look like a magician about once a month.

## Watch out for

- **A query inside a loop.** One for the list, and then one more for each item. It's known as N+1, and it's probably in your code right now.
- **`SELECT *`** in code that needs two columns.
- **Long transactions.** Don't hold one open while you wait for another service.
- **Backups nobody has restored.** They're a hope, not a backup.
- **The default isolation level.** It allows more than you'd think. Look up what yours promises.

## With AI

AI writes good SQL, and it'll happily write good SQL that answers a slightly different question. Check the result with a few rows you can count by hand.

If an agent needs to look at your data, give it an account that can only read, preferably from a copy. There are stories. You don't want to be one.

## Try it

Turn on query logging, open the busiest page of your product and count the queries. Most people are surprised, and then a little quiet.

From here, go to [data modelling](key-concepts/data-modeling.md), or to [databases at scale](scalability/database.md) when one isn't enough.
