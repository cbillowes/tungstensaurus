---
title: Big-endian and little-endian
sidebar_position: 8
description: Which end of a number goes first? Computers don't agree. Write a 1 and let someone else read 16 million.
cover: /img/concepts/endian.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { byteOrder } from '@site/src/components/Concepts/everyday';

# Big-endian and little-endian

Two ways to put the same number in memory, and a very old argument about eggs.

![Two royal guards glaring at each other, each hugging an enormous boiled egg](/img/concepts/endian.webp)

## The idea

A byte only counts to 255, so bigger numbers need several of them. Which one goes first?

- **Big-endian** starts with the big end, the way you write numbers. A thousand and one begins with the thousand.
- **Little-endian** starts with the small end.

Neither is better. The names come from *Gulliver's Travels*, in which two empires go to war over which end of a boiled egg you should crack. In 1980, Danny Cohen [borrowed them](https://www.rfc-editor.org/ien/ien137.txt) for engineers who were having much the same discussion.

<Demo {...byteOrder} />

## Who does what?

| Order | Used by |
| --- | --- |
| **Little** | Nearly every computer and phone you've touched: Intel, AMD, and ARM as it's normally set up |
| **Big** | Network protocols such as TCP/IP, so it's also called "network order", and some file formats, such as PNG |

So your computer turns numbers around all day long, whenever it talks to another one. It never mentions it.

## Example

JavaScript lets you choose:

```js
const view = new DataView(new ArrayBuffer(4));

view.setUint32(0, 1, true); // true means little-endian
console.log(view.getUint32(0, true)); // 1
console.log(view.getUint32(0, false)); // 16777216
```

## When do you need this?

Hardly ever, and then for a whole afternoon. Most of the time JSON, your database and your language deal with it. You'll meet it when you read a binary file, talk to a device or write a protocol.

There's a clue to look out for: **numbers that are absurd, but always absurd in the same way.** If 1 turns into 16,777,216, you know which page to come back to.

## Watch out for

- **Assuming.** Look it up in the description of the format, and write the order down in yours.
- **Text.** UTF-8 doesn't have this problem. UTF-16 does, which is why some files begin with a mysterious extra character.
- **Tests on one computer.** It'll agree with itself every time.

## With AI

Decoding a strange file is a good job for it. Give it some bytes in hex and a value you know is in there, and ask it to find the layout. Then test that with a second file, since almost any theory fits one example.

## Try it

Run `printf '\x01\x00\x00\x00' | od -An -tu4` in a terminal. If it says 1, your computer cracks its eggs at the little end.
