---
title: Procedural
sidebar_position: 2
description: Steps, in order. Run the code one line at a time, and find out when plain and simple is the right choice.
cover: /img/paradigms/procedural.webp
---

import StepThrough from '@site/src/components/Paradigms/StepThrough';

# Procedural programming

Write down the steps in order, and group them into procedures you can reuse. It's how most of us started, and it's still a perfectly good way to work.

![A girl concentrating hard on a board of glowing dominoes, the first one just starting to fall](/img/paradigms/procedural.webp)

## The idea

- **Imperative** code tells the computer how to do something, one statement at a time, changing variables along the way.
- **Procedural** code is imperative code organised into named procedures, also called functions or subroutines.

Data and procedures are separate. You pass the data in, and the procedure works on it.

## Example

```js
function sumPaid(orders) {
  let sum = 0;
  for (const order of orders) {
    if (order.paid) {
      sum += order.total;
    }
  }
  return sum;
}

console.log(sumPaid(orders)); // 400
```

You can follow it with your finger. Or with a button:

<StepThrough />

Notice that `sum` keeps changing as you go. That's what makes this style easy to follow when it's short, and hard when it's long.

## Good for

- Scripts, command-line tools and one-off jobs
- Processes that really are a sequence, such as import, check, save
- Code where you need close control over memory or speed

## Watch out for

- **Shared state.** When many procedures change the same global data, it's hard to tell who broke it.
- **Procedures that grow.** One more step is always easy to add. Split them before you need a map.
- **Rules scattered about.** If five procedures each check whether an order can be refunded, one of them will be out of date.

## Where you'll meet it

C, Pascal, Fortran, COBOL, Go, shell scripts and most short Python scripts.

## With AI

AI loves a long function, because adding one more step at the end always looks reasonable. Ask it to list the steps before it writes any code. If there are more than about seven, ask for smaller functions with names you'd say out loud.

## Try it

Find the longest function you've written this month. Give each group of steps a name and move it into its own function. Does the original now read like a summary?
