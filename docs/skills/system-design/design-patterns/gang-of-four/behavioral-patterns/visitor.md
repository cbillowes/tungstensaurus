---
description: Give a structure new abilities without changing its classes. Send two visitors through a document, then break them.
cover: /img/patterns/visitor.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { visitor } from '@site/src/components/Patterns/behavioural';

# Visitor

Add **new jobs** to a set of objects, without changing the objects.

![A travelling vet examining a tortoise, while a goat waits its turn](/img/patterns/visitor.webp)

## The idea

The vet comes to the farm and knows what to do for each animal: one thing for a tortoise, another for a goat. Next week a photographer comes, and does something entirely different with the same animals. The tortoise didn't have to learn anything. It only had to say, "I'm a tortoise."

## Example

```js
const page = [
  { type: 'heading', text: 'Teapots' },
  { type: 'paragraph', text: 'They pour. Usually.' },
  { type: 'image', alt: 'A teapot, pouring' },
];

const words = (text) => text.split(' ').length;

// Each visitor is one job, with an answer for every type
const countWords = {
  heading: (node) => words(node.text),
  paragraph: (node) => words(node.text),
  image: (node) => words(node.alt),
};

const toHtml = {
  heading: (node) => `<h1>${node.text}</h1>`,
  paragraph: (node) => `<p>${node.text}</p>`,
  image: (node) => `<img alt="${node.alt}">`,
};

const visit = (nodes, visitor) => nodes.map((node) => visitor[node.type](node));

console.log(visit(page, countWords)); // [ 1, 3, 3 ]
```

In Java or C#, each class gets an `accept(visitor)` method that calls the right one. It's the same idea with more paperwork.

<Demo {...visitor} />

## Good for

- Structures that hardly ever change, with jobs that keep coming
- Documents, tax rules, and code itself. Compilers and linters work like this.

## Watch out for

- **New types.** Every visitor has to learn about the new animal. If your types change more often than your jobs, put the jobs in the types instead.
- **Using it because it's clever.** It's the hardest of the 23 to explain, and somebody will have to explain it.
- **Languages with something better.** Pattern matching, as in Rust, Kotlin, Python or modern Java, often does the same in fewer lines. Some of them even warn you when you forget a type.

## Where you'll meet it

ESLint rules and Babel plugins. If you've ever written a rule for `CallExpression`, you were the vet.

## With AI

You'll seldom need to write a visitor by hand now, but they're a great thing to ask for. "Write a codemod that renames `getUser` to `fetchUser` everywhere" gets you a visitor that walks through your code, which is far more reliable than having AI edit 200 files one at a time. You can review the visitor, run it, and run it again.

## Try it

Look inside an ESLint plugin that you use. Find a rule you understand. Now you've read a visitor.
