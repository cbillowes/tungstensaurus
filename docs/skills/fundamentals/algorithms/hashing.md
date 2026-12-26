---
sidebar_position: 4
description: Turn anything into a number and know where to look. Hang some coats, cause a collision, and learn which hash is safe for passwords.
cover: /img/fundamentals/hashing.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { hashing } from '@site/src/components/Fundamentals/algorithms';

# Hashing

Turn something of any size into a small number, so you know where to look for it.

![A cloakroom attendant hanging up a teal coat and holding an orange ticket](/img/fundamentals/hashing.webp)

## The idea

A good cloakroom doesn't search. Your ticket says which hook, and your coat is on it.

A **hash function** makes the ticket. Give it a name, a file or a whole film, and it returns a number of a fixed size. The same input always gives the same number. A **hash table** uses that number to pick a hook, and that's how a map finds one customer among millions in about one step.

There are more possible coats than hooks, so sometimes two end up in the same place. That's a **collision**, and it's normal:

<Demo {...hashing} />

Hash tables deal with it by keeping a short list on each hook (**chaining**) or by trying another hook nearby (**open addressing**). When it gets crowded, they move everything to a bigger table.

## It's not only for tables

| You want to | Use | For example |
| --- | --- | --- |
| Find things quickly | A fast hash | Maps, sets, `GROUP BY` in a database |
| Notice that something changed | SHA-256 | Git, downloads, file names such as `app.3f9a1c.js` |
| Spread work over servers | **Consistent hashing** | Caches and databases, so that adding a server only moves some of the keys |
| Store passwords | A **slow** hash with a salt: Argon2id, scrypt or bcrypt | Every login form you'll ever build |
| Prove who sent a message | An HMAC, which mixes in a secret key | Webhooks |

## Example

```js
import { createHash } from 'node:crypto';

const fingerprint = (text) => createHash('sha256').update(text).digest('hex').slice(0, 8);

console.log(fingerprint('Hello')); // 185f8db3
console.log(fingerprint('Hello!')); // 334d016f
```

One extra character, and the result looks nothing like the first. That's on purpose.

## Watch out for

- **Fast hashes for passwords.** An attacker with a graphics card can try billions of SHA-256 hashes a second. Being slow is the feature.
- **MD5 and SHA-1 for security.** People can make two files with the same hash. They're still fine for noticing accidents.
- **Mixing up hashing and encryption.** You can decrypt something that was encrypted. A hash doesn't go back.
- **Equal things with different hashes.** In Java, C# and Python, if you define what "equal" means, define the hash to match. If you don't, things vanish from your maps.
- **Predictable hashes.** If strangers choose the keys, they can put them all on one hook on purpose, and your server grinds to a halt. Most modern languages add some randomness to prevent it.

## With AI

Old tutorials live forever in the training data, so now and then you'll be offered MD5 for passwords. Say no, and use your framework's own login code.

Hashes are also handy for saving money. Keep the hash of each document you've sent to a model, and you only need to process the ones that changed.

## Try it

Run `git hash-object README.md`, change one letter and run it again. Now you know how Git notices.
