---
title: Declarative
sidebar_position: 5
description: Declarative programming explained with SQL, how it differs from imperative code and what to do when the abstraction leaks.
---

# Declarative programming

Describe the result you want, and let something else work out how to get there.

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

## Try it

Find a loop in your code that filters, sorts or groups rows after loading them from a database. Could the query do it instead? Compare how much data each version loads.
