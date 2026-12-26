---
sidebar_position: 3
description: How to change a database schema while the application is running, using expand and contract, safe backfills and a way back.
---

# Zero-downtime migrations

You're changing the wheels while the car is moving. The trick is to have eight wheels for a while.

## The situation

The `users` table has a `name` column that should be called `full_name`. It has 40 million rows, and the app runs on 12 servers that are updated one at a time. On your laptop, the rename takes a millisecond.

In production, old and new code run side by side for several minutes. Whichever name the column has, half your servers will be asking for the other one.

## Your options

| Option | Good when | What it costs you |
| --- | --- | --- |
| Leave it, and map the name in code | Only the name is wrong | A small oddity to explain to new people |
| Take a maintenance window | Users can live without it for a bit | Downtime, and pressure if it overruns |
| Expand and contract | It has to stay up | Several deployments over days or weeks |

## How to choose

Ask whether it's worth it at all. For a pure rename, mapping it in code is often the best answer. For a change of type, a split table or a new format, you need **expand and contract**, also known as parallel change:

| Step | What you deploy | Can you go back? |
| --- | --- | --- |
| 1. Expand | Add `full_name`, allowing nulls | Yes, nothing uses it |
| 2. Write both | Code writes both columns and reads `name` | Yes |
| 3. Backfill | Copy old rows across in small batches | Yes |
| 4. Check | Compare the two columns until they match | Yes |
| 5. Read new | Code reads `full_name`, still writes both | Yes, because `name` is still up to date |
| 6. Stop writing old | Code only uses `full_name` | Not easily, because `name` is now going stale |
| 7. Contract | Drop `name` | No, short of a restore |

Each step has to be live on **every** server before the next one starts. If you backfill while an old server is still writing only `name`, you'll miss rows.

Watch the constraints, too. If `name` doesn't allow nulls, relax that before step 6 or new sign-ups will fail.

### Backfilling without causing an outage

One big `UPDATE` holds locks on 40 million rows until it finishes. Go in small batches instead, and repeat until nothing is left:

```sql
UPDATE users
SET full_name = name
WHERE id IN (
  SELECT id FROM users
  WHERE full_name IS NULL AND name IS NOT NULL
  ORDER BY id
  LIMIT 1000
);
```

Pause between batches, watch replication lag and make it safe to stop and restart. On a table this size, remember the last `id` you reached, so each batch doesn't search from the beginning.

### Mind the locks

Even a quick schema change can need a brief exclusive lock. In PostgreSQL, if a long query is in the way, your `ALTER TABLE` waits, and everything after it queues up behind. Set a short `lock_timeout` so that it gives up and you can try again. Create indexes with `CREATE INDEX CONCURRENTLY`. Other databases have their own rules, so check yours.

## What goes wrong

- **Testing on a tiny table.** Everything is instant with 50 rows. Rehearse on something the size of production.
- **Forgetting the other readers.** Reports, exports, scheduled jobs and that one spreadsheet may all use the old column.
- **Never contracting.** Half-finished migrations confuse people for years. Book step 7 when you start step 1.
- **Putting the migration and the code in one deployment.** If the code has to be rolled back, the schema won't politely follow.

## Questions to ask

- At each step, can the old and new code both work with this schema?
- What's the plan if we stop halfway through?
- Which step can't be undone, and what do we check before taking it?
- Do we have a backup, and has anyone restored one lately?

## Try it this week

Look at your team's last schema change and split it into the steps above. Where would it have broken if a deployment had stopped halfway? If the answer is "nowhere", go and thank whoever wrote it.

## Read more

- [Parallel Change](https://martinfowler.com/bliki/ParallelChange.html), on expand and contract for more than databases
- [Online migrations at scale](https://stripe.com/blog/online-migrations), on how Stripe moved hundreds of millions of records
- [PostgreSQL's ALTER TABLE](https://www.postgresql.org/docs/current/sql-altertable.html) reference, for which changes take which locks
