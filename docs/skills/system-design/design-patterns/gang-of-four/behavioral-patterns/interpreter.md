---
description: Build a tiny language out of small pieces that each know their own meaning. Decide who gets free delivery.
cover: /img/patterns/interpreter.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { interpreter } from '@site/src/components/Patterns/behavioural';

# Interpreter

Give a **small language** its meaning, by letting each piece of a sentence know how to work itself out.

![An archaeologist studying a stone tablet carved with a bird, a sun and a fish](/img/patterns/interpreter.webp)

## The idea

Marketing wants free delivery for "orders over €100 by members". Next week it's "over €100, or members, but not in December". You could release a new version every time. Or you could write the few small pieces such rules are made of (*over*, *and*, *or*, *not*) and let the rules be data.

## Example

```js
const over = (amount) => (order) => order.total > amount;
const member = (order) => order.member;
const and = (a, b) => (order) => a(order) && b(order);
const not = (a) => (order) => !a(order);

const freeDelivery = and(over(100), member);

console.log(freeDelivery({ total: 120, member: true })); // true
console.log(freeDelivery({ total: 120, member: false })); // false
```

Pieces fit inside pieces, so a rule is a little tree. If that sounds familiar, it's a [composite](../structural-patterns/composite.md) with opinions.

<Demo {...interpreter} />

## Good for

- Rules that change more often than you release: discounts, filters, permissions, alerts
- Search boxes that understand `status:open author:ada`

## Watch out for

- **Growing a programming language by accident.** First it needs *and*. Then variables. Then somebody asks for loops, and you're maintaining a bad copy of JavaScript.
- **Rules nobody can test.** If people can edit rules, let them try one on a few examples first.
- **`eval()`.** Never run text from users as code, however convenient it looks.
- **Building it at all.** There are good libraries for expressions, templates and parsing.

## Where you'll meet it

SQL, regular expressions, spreadsheet formulas and template languages. You've used a lot more of them than you'll ever write.

## With AI

"Let people describe the rule in plain English" is suddenly possible, and a small language makes it safe. Have AI translate the sentence into your handful of pieces, show the result to a person, and let your interpreter run it. The model writes the rule once. It doesn't get to make up a different answer for every order.

## Try it

Which `if` in your code gets changed because somebody outside the team asked? Which three or four pieces would they need to change it themselves?
