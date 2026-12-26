---
description: Share what's the same between thousands of objects, and keep only what's different. Plant a million trees and see.
cover: /img/patterns/flyweight.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { flyweight } from '@site/src/components/Patterns/structural';

# Flyweight

When you have a huge number of similar objects, **share the parts that are the same**.

![A tiny mouse in boxing gloves almost as big as itself](/img/patterns/flyweight.webp)

## The idea

A forest in a game has a million trees, but only three kinds. Every oak looks like every other oak, and only the position is different. So keep one picture of an oak, and have a million small objects point at it.

- **Shared** (the book says *intrinsic*): the same for all of them, such as the picture
- **Its own** (*extrinsic*): different for each, such as the position

## Example

```js
const kinds = new Map();

function treeKind(name) {
  if (!kinds.has(name)) kinds.set(name, { name, picture: `${name}.png` });
  return kinds.get(name);
}

const forest = [
  { x: 1, y: 5, kind: treeKind('oak') },
  { x: 8, y: 2, kind: treeKind('oak') },
];

console.log(forest[0].kind === forest[1].kind); // true, it's the same oak
```

<Demo {...flyweight} />

## Good for

- Games, maps, text editors and charts with a great many items
- Repeated values in large data sets, such as country names in ten million rows

## Watch out for

- **Changing something shared.** Paint one oak red and it's autumn everywhere. Make the shared part read-only.
- **Using it for a few hundred objects.** You'll save less memory than the browser tab you forgot about.
- **Not measuring first.** This one is purely about performance, so look at the numbers before and after.

## Where you'll meet it

Mostly out of sight. Java and Python reuse small numbers, many languages share identical strings, and columnar databases store repeated values once.

## With AI

AI can suggest this from a description, but it can't see your memory. Take a heap snapshot, give it the numbers, and ask what's worth sharing. Otherwise you'll get a clever fix for something that wasn't slow.

## Try it

Open the memory tab in your browser's developer tools and take a snapshot of your app. What do you have the most of?
