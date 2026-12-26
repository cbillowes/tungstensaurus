---
sidebar_position: 7
description: Add servers when it's busy, and send them home when it isn't. Let a crowd in and see whether they arrive in time.
cover: /img/concepts/autoscaling.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { crowd } from '@site/src/components/Concepts/scale';

# Autoscaling

Let the system add servers when it's busy, and remove them when it isn't.

![A delighted street musician stretching his accordion as far as it'll go](/img/concepts/autoscaling.webp)

## The idea

Something watches a number, such as how busy your servers are. If it's too high, it starts another one. If it's low for a while, it stops one. In and out, like the accordion.

It sounds like magic, and there's a catch: **it only reacts to what has already happened.** Then the new server has to start. In the meantime, the crowd is at the door:

<Demo {...crowd} />

## Which way?

- **Out and in** (horizontal) adds and removes servers. It's the usual one. Your application has to be fine with being several.
- **Up and down** (vertical) gives one server more or less power. It often means a restart, so it suits things that can't be split, or finding out how big they should be.

You can use both. Just don't let them both react to the same number, or they'll argue.

## Which number?

| Watch | Good for | Mind |
| --- | --- | --- |
| **Processor use** | Work that's mostly calculating | An application that's waiting for a database looks relaxed while it drowns |
| **Requests per server** | Web applications | You need to know how many one can handle |
| **How long the queue is** | Background workers | Look at how *old* the oldest job is, too |
| **The clock** | A crowd you know is coming | It won't be there at 9am on a holiday |

## Example

In Kubernetes, it takes a few lines:

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: shop
spec:
  scaleTargetRef: { apiVersion: apps/v1, kind: Deployment, name: shop }
  minReplicas: 2     # one can fail
  maxReplicas: 20    # so can your budget
  metrics:
    - type: Resource
      resource:
        name: cpu
        target: { type: Utilization, averageUtilization: 70 }
```

Why 70% and not 95%? The remaining 30% is what you live on while the new servers are getting dressed.

## Watch out for

- **No maximum.** An attack, or a bug in a loop, is also traffic. You'll pay for every visitor.
- **Up and down and up again.** Grow quickly and shrink slowly, or it'll never settle.
- **Moving the problem.** Twenty servers can knock over a database that four could not.
- **Slow starters.** If your application needs three minutes to wake up, fix that first.

## With AI

Traffic from agents comes in sharper bursts than traffic from people. They don't go for lunch, and a hundred of them can arrive in the same second. Limits for each client help more than extra servers.

If a feature calls a model, look at the provider's limits as well. Adding servers only means you'll reach them sooner.

## Try it

Look at last week's graph of traffic, with the number of servers underneath. Do they move together? If the second line is flat, you either don't need autoscaling or you don't have it.
