---
title: Declarative
sidebar_position: 5
description: Say what you want and let something else work out how. Build a query, then find out what to do when it's slow.
cover: /img/paradigms/declarative.webp
---

import Query from '@site/src/components/Paradigms/Query';

# Declarative programming

Describe the result you want, and let something else work out how to get there.

![A traveller in a yellow coat holding up a large glowing map pin](/img/paradigms/declarative.webp)

## The idea

Imperative code is giving a taxi driver directions. Declarative code is giving them the address. You trade control over the route for less to think about, and usually the driver knows about the roadworks.

Something still has to do the steps. With SQL, it's the query planner. With HTML and CSS, it's the browser. With Terraform, it's a tool that compares what you have with what you asked for.

## Example

```sql
SELECT SUM(total)
FROM orders
WHERE paid = TRUE;
```

There's no loop, no running total and no order of events. The database can scan the table, use an index or split the work between several processes. If someone adds an index next year, this query can get faster without changing.

Now ask for something else:

<Query />

## Good for

- Querying data
- User interfaces: say how the screen should look for a given state, instead of updating it piece by piece
- Infrastructure and configuration, as in [infrastructure as code](../practices/iac.md)
- Build files and validation rules

## Watch out for

- **Not knowing what happens underneath.** Two queries with the same result can differ enormously in speed. Learn to read the query plan with `EXPLAIN`.
- **Harder debugging.** You can't always step through it, so learn what the tool can show you.
- **Configuration that grows loops and conditions.** At some point your YAML has become a programming language, and not a nice one.

## Where you'll meet it

SQL, HTML, CSS, regular expressions, Terraform, Kubernetes manifests, GraphQL queries and React components.

## With AI

A prompt feels declarative: you describe the result and something else works out the steps. The difference is that a database gives you the same answer every time, and a mistake in your SQL is still your mistake. A model may understand you differently on Tuesday.

So let AI write the query, then read it. It can easily join two tables in a way that counts some orders twice, and the total will look perfectly believable. Try it on a few rows where you already know the answer.

## Try it

Find a loop in your code that filters, sorts or groups rows after loading them from a database. Could the query do it instead? Compare how much data each version loads.
