---
title: Bit manipulation
sidebar_position: 11
description: Pack several yes-or-no answers into one number. Flip some switches and finally understand chmod.
cover: /img/fundamentals/bit-manipulation.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { permissions } from '@site/src/components/Fundamentals/algorithms';

# Bit manipulation

Work with the ones and zeros directly.

![A round teal robot flipping one of eight switches, some with their lights on](/img/fundamentals/bit-manipulation.webp)

## The idea

A number inside a computer is a row of switches. Usually you care about the number. Sometimes the switches are more interesting, because each one can answer a yes-or-no question.

<Demo {...permissions} />

## Example

```js
const READ = 1 << 2; // 100, which is 4
const WRITE = 1 << 1; // 010, which is 2
const RUN = 1 << 0; // 001, which is 1

let mode = READ | RUN; // 101: switch both on
mode |= WRITE; // 111: switch WRITE on
mode &= ~RUN; // 110: switch RUN off
mode ^= READ; // 010: flip READ

console.log((mode & WRITE) !== 0); // true: is WRITE on?
```

| Operator | In words | Used to |
| --- | --- | --- |
| `&` and | On if both are on | Check a switch |
| <code>&#124;</code> or | On if at least one is on | Switch on |
| `^` xor | On if they're different | Flip |
| `~` not | The other way round | Make a mask for switching off |
| `<<` left shift | Move everything left | Multiply by 2, 4, 8… |
| `>>` right shift | Move everything right | Divide by 2, 4, 8… and round down |

## Where you'll meet it

- **File permissions.** `chmod 755` is three groups of three switches.
- **Networks.** The `/24` in `10.0.0.0/24` says how many of the bits belong to the network.
- **Colours.** `#ff9a3d` is three numbers of eight bits each.
- **Databases and search.** Bitmap indexes and Bloom filters answer millions of yes-or-no questions very quickly.
- **AI models.** **Quantization** stores a model's numbers in 8 or 4 bits instead of 16, so that a big model fits on a small machine, a little less precisely.

## Watch out for

- **Being clever for no reason.** Three booleans with names beat one mysterious `6`. Use bits when you have millions of them, or when a format demands it.
- **JavaScript's 32 bits.** `1 << 31` is negative, and `2 ** 32 | 0` is `0`. Use `BigInt` for anything larger.
- **`&` instead of `&&`.** One character less, and quite a different afternoon.
- **"Faster" tricks.** Your compiler already knows that `x * 2` can be a shift. Write what you mean.

## With AI

This is a great thing to ask AI to explain. Paste in the line full of `>>>` and `0xff`, and ask for a version with names, plus a table of a few inputs and outputs. Then check two rows by hand. It's easy to be off by one bit, for people and models alike.

## Try it

What does `chmod 640` allow, and for whom? Work it out with the switches above before you look it up.
