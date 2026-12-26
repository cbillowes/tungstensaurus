---
description: Go through things one at a time without caring where they come from. Ask for the next one and see what gets fetched.
cover: /img/patterns/iterator.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { iterator } from '@site/src/components/Patterns/behavioural';

# Iterator

Go through a collection **one item at a time**, without knowing how it's stored.

![A librarian taking the top book off a pile as tall as he is](/img/patterns/iterator.webp)

## The idea

You only ever ask one question: *what's next?* The answer might come from a list, a tree, a file or a server on the other side of the world. The loop is the same.

This pattern won so completely that it's now part of nearly every language. Each `for...of` loop is an iterator at work.

## Example

You'll rarely write one by hand, but a **generator** is worth knowing. It hands out one value, then pauses until you ask again:

```js
const pages = [['Ada', 'Ben'], ['Cleo', 'Dev'], ['Eve']];
const fetchPage = (number) => pages[number]; // imagine that this is slow

function* customers() {
  for (let number = 0; number < pages.length; number += 1) {
    yield* fetchPage(number);
  }
}

for (const name of customers()) {
  console.log(name);
  if (name === 'Ben') break; // pages 2 and 3 are never fetched
}
```

<Demo {...iterator} />

## Good for

- Anything too big to load at once: large files, long lists from an API, database results
- Hiding pages, so the rest of your code never sees the word `offset`
- Things that never end, as long as you do

## Watch out for

- **Changing a list while looping over it.** Items get skipped or show up twice. Loop over a copy, or collect the changes first.
- **Going through it twice.** Many iterators can only be used once. The second loop does nothing, politely.
- **A query for each item.** A loop that looks innocent can call the database a thousand times.

## With AI

Answers from AI models arrive piece by piece, and the code that reads them is an iterator: `for await (const chunk of stream)`. That's how text can appear while it's still being written.

When AI writes a loop for you, ask where the data comes from. Loading everything into memory works beautifully with the ten rows in the example.

## Try it

Find a place where you load a whole list and use only the first few. What would change if you asked for one at a time?
