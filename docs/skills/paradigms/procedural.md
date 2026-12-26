---
title: Procedural
sidebar_position: 2
description: Procedural programming explained with an example, including how it relates to imperative programming, when to use it and what to watch out for.
---

# Procedural programming

Write down the steps in order, and group them into procedures you can reuse. It's how most of us started, and it's still a perfectly good way to work.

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

You can follow it with your finger: start at zero, look at each order, add it if it's paid.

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

## Try it

Find the longest function you've written this month. Give each group of steps a name and move it into its own function. Does the original now read like a summary?
