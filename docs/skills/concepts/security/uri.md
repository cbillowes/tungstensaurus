---
sidebar_position: 2
description: A phone book for stolen passwords, and how a pinch of salt ruins it. Store two passwords and see what a thief learns.
cover: /img/concepts/rainbow-tables.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { lookup } from '@site/src/components/Concepts/everyday';

# Rainbow tables

A big list of passwords that somebody has already worked out, so that a stolen hash can simply be looked up.

![A raccoon in a striped jumper, searching through a huge book with rainbow-coloured pages by torchlight](/img/concepts/rainbow-tables.webp)

## The idea

You never store a password. You store its [hash](../../fundamentals/algorithms/hashing.md), which can't be turned back. When somebody logs in, you hash what they typed and compare.

A thief who steals the hashes can't reverse them either. But they can hash every likely password *in advance*, and look yours up. (A real rainbow table is a clever way to keep such a list small. The idea's the same.)

The answer is **salt**: some random text for each person, mixed in before you hash. It isn't secret. It only has to be different for everyone, so that a list made in advance is useless.

<Demo {...lookup} />

## What you need

| Ingredient | What it stops |
| --- | --- |
| **A hash** | Reading the passwords |
| **A salt for each person** | Lists made in advance, and seeing who has the same password |
| **A slow hash:** Argon2id, scrypt or bcrypt | Guessing billions of times a second |
| **A check against leaked passwords** | `123456`, which no recipe can save |

## Example

Any decent library does all of it, including the salt:

```js
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const hash = (password, salt = randomBytes(16)) => ({ salt, key: scryptSync(password, salt, 64) });

const matches = (password, { salt, key }) => timingSafeEqual(hash(password, salt).key, key);

const stored = hash('purple otter sings at noon');

console.log(matches('purple otter sings at noon', stored)); // true
console.log(matches('123456', stored)); // false
```

It's here to show you how it works. For a real product, use the login that comes with your framework, or a service. [OWASP's password advice](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) has the current settings.

## Watch out for

- **One salt for everybody.** Then a thief only has to make one new list.
- **MD5, SHA-1 or plain SHA-256 for passwords.** They're fast, and here that's the problem.
- **Rules such as "one capital and one symbol".** You'll get `Password1!`. Ask for length, and allow spaces.
- **An email with your password in it.** If a site can send you your password, it hasn't been hashed. Leave.

Better still, store no passwords at all. With a **passkey**, there's nothing on your server worth stealing.

## With AI

Old tutorials are still in there, so you may be offered `md5(password)` with a straight face. Name the algorithm you want, and read the login code twice.

Guessing has got better as well. Tools learn from real leaks how people think, and your clever trick with the `3` instead of the `e` was one of the first things they noticed.

## Try it

Look up your own email address on [Have I Been Pwned](https://haveibeenpwned.com/). Then get a password manager, if you haven't already.
