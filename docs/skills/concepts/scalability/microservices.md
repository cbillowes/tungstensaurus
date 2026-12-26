---
title: Microservices
sidebar_position: 7
description: Many small applications instead of one. See why every team can meet its target while every second page is slow.
cover: /img/concepts/microservices.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { slowest } from '@site/src/components/Concepts/scale';

# Microservices

Many small applications, each with its own job, its own data and its own opinion about date formats.

![Three little robots in a marching band, and the last one is facing the wrong way](/img/concepts/microservices.webp)

## The idea

Each service does one thing for the business, and one team can change it and release it without asking anyone. That's the real gain: **teams that don't wait for each other**. For three people, it's a solution to a problem they don't have.

You can also scale one part and leave the rest. It's a nice extra, and seldom the reason.

The price is the network between them. Function calls don't get lost, and they don't have bad days:

<Demo {...slowest} />

## What you need before you have twenty

- **Releases without ceremony.** If a release takes an afternoon, twenty of them take all month.
- **One ID through all of it,** so that you can follow a request from service to service. That's **tracing**.
- **Timeouts and a plan B** on [every call](../reliability.md).
- **An owner for each one,** by name, including on Sunday.
- **A template** for new ones, or you'll have twenty ways to write a log line.

## How they talk

| Way | Use it when | Mind |
| --- | --- | --- |
| **Ask and wait** (HTTP, gRPC) | You need the answer now | If they're down, so are you |
| **Announce it** (events) | Others may want to know, and you don't care who | You'll find out who was listening when you change it |

Agree on the shape of the messages, and check it in the build. You can add fields without asking. Removing one [takes a conversation](../../../senior/evolving-systems/changing-an-api.md).

## Watch out for

- **Sharing a database.** Then they're not separate, they've just stopped talking.
- **Having to release them together.** That's one application, with the network in all the wrong places.
- **Chains.** A asks B, B asks C, and C is having lunch. If one page needs five services, ask them at the same time, or keep a copy of what you need.
- **Copying Netflix.** They have Netflix's problems. They also have Netflix's engineers.

## With AI

A small service fits in an agent's memory, so changes *inside* one go well. Changes *across* four of them don't, because it sees one at a time and guesses the rest. Written contracts and tests between services help it as much as they help you.

It has also made it very cheap to create a new service. Keeping one alive still costs the same.

## Try it

Pick a page and count how many services have to work before it shows up. Then turn one off on a test system. Was it the number you'd counted?

Thinking of splitting something? Read [when to split a service](../../../senior/architecture/service-boundaries.md) first.
