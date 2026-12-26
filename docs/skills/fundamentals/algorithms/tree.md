---
title: Trees
sidebar_position: 5
description: Things inside things inside things. Grow a search tree, ruin it with sorted data, and see why databases care.
cover: /img/fundamentals/tree.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { searchTree } from '@site/src/components/Fundamentals/algorithms';

# Trees

One item at the top, others below it, and more below those.

![A smiling sloth in an orange scarf, hanging upside down from a branch](/img/fundamentals/tree.webp)

Computer scientists draw their trees upside down, with the root at the top and the leaves at the bottom. The sloth has no problem with this.

## The idea

Every item in a tree is the top of a smaller tree. So you can write a function that deals with one item and calls itself for the rest. This is **recursion**, and trees are where it finally makes sense.

You already work with trees all day: folders, web pages, JSON, comments with replies, and the code itself.

## Walking through one

```js
const menu = {
  name: 'Home',
  children: [
    { name: 'Shop', children: [{ name: 'Teapots', children: [] }] },
    { name: 'Help', children: [] },
  ],
};

const names = ({ name, children }) => [name, ...children.flatMap(names)];

console.log(names(menu)); // [ 'Home', 'Shop', 'Teapots', 'Help' ]
```

The order matters:

| Order | What it does | Good for |
| --- | --- | --- |
| **Pre-order** | The parent, then its children | Printing a menu, copying a tree |
| **Post-order** | The children, then their parent | Adding up folder sizes, deleting folders |
| **In-order** | The left side, the parent, the right side | Reading a search tree from small to large |
| **Level by level** | Everything at the top first | Finding whatever is closest to the root |

## Search trees

In a **binary search tree**, everything smaller goes on one side and everything larger goes on the other. Finding something is a matter of asking "smaller or larger?" on the way down. That works very well, until it doesn't:

<Demo {...searchTree} />

**Balanced trees**, such as red-black and AVL trees, rearrange themselves so that this can't happen. You'll use them through your language's sorted map, and you'll probably never write one.

Databases use **B-trees**. Each step has hundreds of branches instead of two, so a table with millions of rows is only three or four steps deep. This is the reason an index makes a slow query quick, and why it's also good for ranges and sorting.

## Watch out for

- **Very deep trees.** Each call to itself uses some of the stack, and a tree that's 100,000 levels deep will use up all of it. Keep your own list of what's left to visit instead.
- **Trees that aren't.** If an item can end up being its own grandparent, you have a [graph](graphs.md) and an endless loop. Users will manage this with your category editor within a week.
- **One query for each level.** To read a tree from a database, use a recursive query (`WITH RECURSIVE`) and get it in one go.

## With AI

Ask for a function that works on a tree and you'll usually get a good one, since this is textbook material. Test the parts the textbook skips: an empty tree, one item, a very deep one, and one that loops back on itself.

Coding tools use trees too. Many of them parse your code into a syntax tree, so they can find a function by what it is and not just by its name.

## Try it

Write a function that adds up the sizes of a folder and everything in it. If your first version is longer than ten lines, have another look at the example.
