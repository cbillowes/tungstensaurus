---
title: Single Responsibility
sidebar_position: 2
description: One module, one group of people who can ask it to change. See what breaks when three departments share a file.
cover: /img/patterns/srp.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { singleResponsibility } from '@site/src/components/Patterns/principles';

# Single Responsibility Principle (SRP)

> A module should have one, and only one, reason to change.

![A one-man band playing far too many instruments at once](/img/patterns/srp.webp)

## The idea

People often read this as "a class should do one thing", then argue about what a thing is. Robert C. Martin later said it more usefully: a module should answer to **one group of people**.

If finance, marketing and operations can all ask for changes to the same class, it has three responsibilities. Sooner or later, one of them gets their change and another gets a bug.

## Example

```js
// Before: three departments, one class
class Invoice {
  total() { /* finance decides this */ }
  toPdf() { /* marketing decides this */ }
  email() { /* operations decides this */ }
}
```

```js
// After: each part can change without the others
class InvoiceCalculator {
  total(lines) {
    return lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
  }
}

class InvoicePrinter { /* turns an invoice into a PDF */ }
class InvoiceMailer { /* sends it */ }

console.log(new InvoiceCalculator().total([{ price: 20, quantity: 3 }])); // 60
```

<Demo {...singleResponsibility} />

## Signs you need it

- **The name needs an "and".** So does `Manager`, `Helper` or `Utils`, which are all ways of writing "and so on".
- **Two teams keep getting merge conflicts** in the same file for unrelated reasons.
- **Testing one part means setting up the others.** You shouldn't need a mail server to check a sum.

## Watch out for

- **Cutting too small.** If you always change two classes together, they were one responsibility. Put them back.
- **Splitting by technical type.** `InvoiceValidator`, `InvoiceMapper` and `InvoiceHelper` can still all change whenever finance sneezes.

## With AI

AI likes to add new code to the file you happen to have open, so classes quietly put on weight. Before accepting a change, ask whether it belongs there. "Which reasons to change does this class have?" is also a good question to ask AI about old code. It's quick, and it doesn't get defensive.

## Try it

Look at the history of your biggest file: `git log --oneline -- path/to/file`. How many different kinds of reasons do you see?
