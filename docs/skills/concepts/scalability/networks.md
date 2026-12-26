---
title: Networks
sidebar_position: 4
description: Why far away is slow, and why faster internet doesn't fix it. Move a server around the world and count the trips.
cover: /img/concepts/networks.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { distance } from '@site/src/components/Concepts/scale';

# Networks

Everything your system says to anyone goes over one, and it takes time.

![A grandfather and his granddaughter talking through two tin cans and a glowing string](/img/concepts/networks.webp)

## The idea

Two numbers matter, and people mix them up:

- **Latency** is how long one trip takes.
- **Bandwidth** is how much fits in at once.

A ship full of hard drives has magnificent bandwidth. You wouldn't want to make a phone call with it.

You can buy bandwidth. Latency has a limit, and it's the speed of light:

<Demo {...distance} />

So the fastest request is the one you don't make, and the second fastest doesn't go far.

## What happens when you open a page

1. **DNS** turns the name into a number. (When everything's broken at once, it's often this one.)
2. **TCP** says hello: "Are you there?" "I'm here!" "Great." That's one trip.
3. **TLS** agrees on a secret, so nobody can listen in. One more, or two if it's older.
4. **HTTP** finally [asks for something](../web/http.md). Another trip.

HTTP/3 does steps 2 and 3 together, over UDP. That's why it helps most on a phone, far from home.

## Fewer trips, shorter trips

| Do this | Why it works |
| --- | --- |
| **Use a CDN** | Your files are in the user's city already |
| **Keep connections open** | You only say hello once |
| **Ask for everything at once** | One question about 30 products beats 30 questions about one |
| **Ask at the same time** | Three requests together take as long as the slowest |
| **Keep friends together** | Put the application next to its database, always |
| **Send less** | Compress it, and leave out the fields that nobody reads |

## Watch out for

- **"It's fast on my machine."** Your machine is zero kilometres from itself. Turn on slow network settings in your browser and have a look.
- **Averages.** Ask for the slowest 1% too. They're real people, and often the ones with the most in their basket.
- **DNS that remembers.** Lower its expiry time *before* you move, not after.
- **Sending data between regions.** Many clouds charge for each gigabyte, and it's never on the first slide.

## With AI

An agent that calls ten tools, one after another, makes ten trips, plus ten to the model. Let it ask for several things at once, and give it one tool that returns what it needs, instead of five that each return a piece.

For answers from a model, start showing the text as it comes in. The whole thing takes just as long, and feels twice as fast.

## Try it

Run `ping` on your own website, then open the network tab and count the requests that wait for another one to finish. Multiply. That's what your users feel in Sydney.

[High Performance Browser Networking](https://hpbn.co/) by Ilya Grigorik explains the rest, and it's free to read online.
