---
title: Object-oriented
sidebar_position: 3
description: Object-oriented programming (OOP) explained with an example, covering encapsulation, abstraction, inheritance and polymorphism.
---

# Object-oriented programming (OOP)

Put data and the behaviour that belongs to it in the same place, then let that place protect its own rules.

## The idea

A program is a group of objects that ask each other to do things. Four ideas come up again and again:

- **Encapsulation:** an object keeps its data to itself and offers methods for working with it.
- **Abstraction:** you use an object without knowing how it does its job.
- **Inheritance:** a class can build on another class.
- **Polymorphism:** different objects can respond to the same message in their own way.

Some languages, such as Java and Python, use classes. JavaScript has classes too, built on top of prototypes, where objects inherit directly from other objects.

## Example

```js
class Order {
  #paid = false;

  constructor(customer, total) {
    this.customer = customer;
    this.total = total;
  }

  pay() {
    if (this.#paid) throw new Error('Already paid');
    this.#paid = true;
  }

  get amountReceived() {
    return this.#paid ? this.total : 0;
  }
}

class OrderBook {
  #orders = [];

  add(order) {
    this.#orders.push(order);
  }

  get sumPaid() {
    return this.#orders.reduce((sum, order) => sum + order.amountReceived, 0);
  }
}

const ada = new Order('Ada', 120);
ada.pay();

const book = new OrderBook();
book.add(ada);
book.add(new Order('Ben', 80));

console.log(book.sumPaid); // 120, because Ben hasn't paid
```

That's a lot of code for a sum, and for a sum it's too much. What you gain is the rule: nobody can pay for an order twice, because the only way to pay is through `pay()`.

## Good for

- Things with a life of their own, such as orders, accounts and game characters
- Rules that must hold wherever the data is used
- Swapping one implementation for another, such as a real payment provider and a fake one for tests

## Watch out for

- **Deep inheritance.** A change to a class affects everything below it. Prefer building objects out of other objects.
- **Classes that do everything.** If the name ends in `Manager`, have a look inside.
- **Objects with only getters and setters.** If all the rules live elsewhere, you have the cost of objects without the benefit.
- **Hidden changes.** Any method might alter the object, which makes bugs harder to trace.

## Where you'll meet it

Java, C#, C++, Ruby, Python, PHP, Swift and Smalltalk, which shaped much of how we think about it.

## Try it

Look for a rule that's checked in more than one place. Could one object own both the data and the rule?

## Go further

The [SOLID principles](../system-design/design-patterns/solid-principles/introduction.md) help you decide what goes in which class. [Design patterns](../system-design/design-patterns/gang-of-four/introduction.md) are common ways of arranging them.
