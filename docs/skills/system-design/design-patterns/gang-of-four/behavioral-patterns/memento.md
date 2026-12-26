---
description: Take a snapshot so you can go back later, without anybody looking inside. Write a risky letter and restore it.
cover: /img/patterns/memento.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { memento } from '@site/src/components/Patterns/behavioural';

# Memento

Take a **snapshot** of an object, so that you can put it back later.

![A photographer smiling at a freshly printed photo of a sunset](/img/patterns/memento.webp)

## The idea

You save your game before the big fight. You don't know what's in the save file, and you don't need to. You only need it to work when it all goes wrong in about forty seconds.

There are two roles. The object makes its own snapshots and knows how to restore them. Somebody else keeps them, **without looking inside**.

## Example

```js
class Editor {
  #text = '';

  type(words) { this.#text += words; }
  save() { return Object.freeze({ text: this.#text }); }
  restore(snapshot) { this.#text = snapshot.text; }
  get text() { return this.#text; }
}

const editor = new Editor();
editor.type('Dear boss, ');
const snapshot = editor.save();

editor.type('I quit');
editor.restore(snapshot);

console.log(editor.text); // Dear boss,
```

<Demo {...memento} />

## Good for

- Undo, when reversing each step would be difficult
- Drafts and autosave
- Trying something risky, and going back if it fails

## Watch out for

- **Size.** A full copy after every key press adds up. Save less often, or store only the differences.
- **Snapshots that aren't.** If the copy shares nested data with the original, it changes along with it. See [prototype](../creational-patterns/prototype.md) for the trap.
- **Old snapshots, new code.** A save from last year may not fit today's version. Store a version number with it.
- **The world outside.** Restoring the editor doesn't bring back the email you sent.

## Where you'll meet it

Save files, database transactions that roll back, and Git, which is a very large album of snapshots with a very difficult photographer.

## With AI

Take a snapshot before you let an agent loose on your code. Commit first, then ask. Going back to a clean state takes a second, and it's often quicker than getting the agent to repair its own repair. The same goes for data: no backup, no bulk update.

## Try it

What's the scariest button in your product? What would you have to save, just before the click, to make it boring?
