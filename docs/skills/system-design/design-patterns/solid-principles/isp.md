---
title: Interface Segregation
sidebar_position: 5
description: Don't make code depend on things it doesn't use. Pick what you need, and see how small the interface gets.
cover: /img/patterns/isp.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { interfaceSegregation } from '@site/src/components/Patterns/principles';

# Interface Segregation Principle (ISP)

> Clients should not be forced to depend on methods they do not use.

![A chef struggling with a giant multi-tool, when he only wanted the spoon](/img/patterns/isp.webp)

## The idea

You asked for a spoon. Somebody handed you the spoon, the saw, the corkscrew and the umbrella, all attached.

Robert C. Martin met this while working on printers at Xerox. One enormous class did everything, so a change to stapling meant rebuilding code that had never stapled anything. The fix was several small interfaces, **each shaped by the code that uses it**.

## Example

```ts
interface Printer { print(page: string): void }
interface Scanner { scan(): string }
interface Fax { fax(page: string, to: string): void }

// The machine can do all of it...
class OfficeMachine implements Printer, Scanner, Fax {
  print(page: string) { console.log(`printing ${page}`); }
  scan() { return 'a scan'; }
  fax(page: string, to: string) { console.log(`faxing ${page} to ${to}`); }
}

// ...and this function only cares that it prints.
function printReceipt(printer: Printer) {
  printer.print('receipt');
}

printReceipt(new OfficeMachine()); // printing receipt
```

<Demo {...interfaceSegregation} />

## It isn't only about interfaces

- **Function arguments.** `sendReceipt(email)` is easier to use and test than `sendReceipt(user)`, which might need all forty fields. Or it might not. Who knows?
- **APIs.** A mobile app that needs a name shouldn't have to download a life story.
- **Permissions.** A service that only reads shouldn't be allowed to delete.

## Watch out for

- **One method per interface, everywhere.** Methods that are always used together belong together.
- **Splitting too early.** One interface with one user is already the right size.

## With AI

If you give an AI agent tools, this principle is about them too. An agent with five clear tools picks the right one more often than an agent with fifty, and one that can't delete the database won't. Give it the spoon.

In ordinary code, AI tends to pass the whole `user` because it's within reach. Ask for the smallest input that works.

## Try it

Find a test that needs a big fake object. How many of its fields does the code really read?
