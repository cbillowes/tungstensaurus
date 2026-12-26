---
title: Logic
sidebar_position: 8
description: Logic programming explained with a Prolog example, covering facts, rules, queries and where the ideas show up today.
---

# Logic programming

State what's true and ask questions. The computer looks for answers that fit.

## The idea

- **Facts** are things that are true: Ada placed an order for 120.
- **Rules** say what follows from them: an order is settled if it has been paid.
- **Queries** ask for something: which orders are settled?

You don't write the search. The language does it, trying possibilities and backing out of dead ends.

## Example

In Prolog, words that start with a capital letter are variables, and `:-` means "if":

```prolog
% order(Id, Customer, Total)
order(1, ada, 120).
order(2, ben, 80).
order(3, ada, 60).
order(4, cleo, 200).

paid(1).
paid(2).
paid(4).

settled(Customer, Total) :-
    order(Id, Customer, Total),
    paid(Id).

sum_paid(Sum) :-
    findall(Total, settled(_, Total), Totals),
    sum_list(Totals, Sum).
```

```text
?- sum_paid(Sum).
Sum = 400.

?- settled(ada, Total).
Total = 120.

?- settled(Who, 80).
Who = ben.
```

Look at the last two. The same rule answers "how much did Ada pay?" and "who paid 80?". You'd need a separate function for each in most other paradigms.

## Good for

- Problems made of rules and constraints, such as timetables, puzzles and permissions
- Following relationships of any depth, such as "who reports to whom?"
- Analysing code and checking policies

## Watch out for

- **Rule order.** In Prolog, the order of facts and rules can affect speed, and whether the program ever finishes.
- **A search that explodes.** A few more conditions can mean millions more possibilities.
- **Few people know it.** Before you add a new language, check whether a library or a recursive SQL query will do.

## Where you'll meet it

Prolog and Datalog, plus some places you may not expect: Datomic uses Datalog for queries, and Open Policy Agent's language, Rego, was inspired by it.

## Try it

Write your family as `parent(...)` facts, then add a rule for grandparents. You can run Prolog in the browser with [SWISH](https://swish.swi-prolog.org/).
