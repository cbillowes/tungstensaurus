---
sidebar_position: 1
description: Decide what the things in your system are and how they fit together. Help Ana move house, and see why one fact can be two.
cover: /img/concepts/data-modelling.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { movingHouse } from '@site/src/components/Concepts/everyday';

# Data modelling

Decide what the things in your system are, what you need to know about them and how they're connected.

![A model maker in paint-stained overalls holding an open doll's house with four neat, glowing rooms](/img/concepts/data-modelling.webp)

## The idea

You'll rewrite the code several times. The data will still be there, looking at you. So it's worth half an hour of thinking before you create the first table.

Most of it is asking slightly annoying questions. Can a customer have two addresses? Can an order have no customer? What happens to the invoice when the price changes? The people who know the business can answer them. The database can't.

<Demo {...movingHouse} />

## Three levels of detail

| Model | What's in it | Who it's for |
| --- | --- | --- |
| **Conceptual** | The things and how they relate: a customer places orders | Everyone, on a whiteboard |
| **Logical** | The details: which fields, which are required, what makes one unique | The team |
| **Physical** | Tables, types and indexes for the database you chose | The database |

Start at the top. If people can't agree on what a "customer" is, choosing a column type won't help.

## Keep each fact in one place, until you can't

**Normalising** means that each fact lives in one place, so it can't disagree with itself. **Denormalising** means keeping a copy on purpose, usually to read faster. Start with the first. When you do the second, decide who updates the copy.

## Let the database say no

```sql
CREATE TABLE orders (
  id          bigint PRIMARY KEY,
  customer_id bigint NOT NULL REFERENCES customers (id),
  total_cents integer NOT NULL CHECK (total_cents >= 0),
  shipped_to  text,                 -- copied when it ships, and never changed
  created_at  timestamptz NOT NULL DEFAULT now()
);
```

Now an order without a customer is impossible, not only unlikely. Your code can forget a rule. A constraint doesn't.

## Watch out for

- **Columns called `status2`, `type` or `flag`.** Someone was in a hurry, and now nobody dares to touch them.
- **"Empty" that means three things.** Unknown, not applicable and not yet are different answers.
- **Overwriting history.** If someone will ask "what was it in March?", keep what it was in March.
- **Everything in one JSON column.** It's flexible on Monday. By Friday, every reader has to know all the shapes it ever had.
- **Money in a `float`.** [Cents go missing](../../fundamentals/algorithms/numerical.md).

## With AI

AI writes a tidy schema from one sentence, and it'll be a schema for the average online shop. It doesn't know that your customers share accounts, or that orders can be split. Let it draft, then ask it, "Which business rules did you assume?" That list is the useful part.

Good names help it, too. An agent that finds `shipped_to` guesses right. One that finds `addr_2` just guesses.

## Try it

Pick the most important table you work with and explain every column to a colleague. The ones you can't explain are your reading list.

When the model has to change while people are using it, read about [migrations without downtime](../../../senior/evolving-systems/zero-downtime-migrations.md).
