---
description: Treat one thing and a whole group of things the same way. Ask a file, a folder and a disk the same question.
cover: /img/patterns/composite.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { composite } from '@site/src/components/Patterns/structural';

# Composite

Treat **one thing** and **a group of things** the same way.

![A girl holding the smallest of a row of opened nesting dolls](/img/patterns/composite.webp)

## The idea

A folder contains files, and also other folders, which contain files, and also other folders. Give both the same methods and you can stop asking which one you've got. The group passes the question on to its members and adds up the answers.

## Example

```js
class File {
  constructor(mb) { this.mb = mb; }
  size() { return this.mb; }
}

class Folder {
  constructor(...items) { this.items = items; }
  size() { return this.items.reduce((sum, item) => sum + item.size(), 0); }
}

const holiday = new Folder(new File(3), new File(5));
const disk = new Folder(holiday, new File(12));

console.log(disk.size()); // 20
```

`Folder` never checks whether an item is a file or a folder. It doesn't care, and that's the whole trick.

<Demo {...composite} />

## Good for

- Anything shaped like a tree: menus, categories, comments with replies, teams within teams
- User interfaces. A React component can be a button or an entire page, and you use both the same way.
- Prices for bundles that contain other bundles

## Watch out for

- **Circles.** Put a folder inside itself and `size()` will take a while. Forever, in fact.
- **Methods that only suit one of them.** What does `file.add(anotherFile)` do? Keep such methods on the group.
- **Trees in a database.** Loading each level with its own query gets slow. Fetch it in one go.

## With AI

AI writes the recursive part correctly nearly every time. What it leaves out is how big your tree is. Tell it about the real data ("up to 50,000 categories, six levels deep, and users can move them around"), and ask what happens if somebody makes a circle.

## Try it

Find a function with one branch for a single item and another for a list of them. Could both have the same method?
