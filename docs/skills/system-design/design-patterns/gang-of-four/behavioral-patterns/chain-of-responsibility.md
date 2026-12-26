---
description: Pass a request down a line until somebody deals with it. Send one through and see where it stops.
cover: /img/patterns/chain-of-responsibility.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { chain } from '@site/src/components/Patterns/behavioural';

# Chain of Responsibility

Pass a request along a line of handlers. Each one **deals with it or passes it on**.

![Three firefighters passing a bucket of water down the line](/img/patterns/chain-of-responsibility.webp)

## The idea

You call the helpdesk. The first person asks if you've turned it off and on again. If that doesn't help, you go to somebody who knows more, and then to somebody who built the thing. Nobody in the line needs to know how long it is, and you only had to call once.

## Example

You've probably used this one already, under the name **middleware**:

```js
const checkLogin = (request, next) =>
  request.user ? next() : '401 Who are you?';

const checkOrder = (request, next) =>
  request.items.length ? next() : '400 That order is empty';

const placeOrder = () => '201 Ordered';

function run(handlers, request) {
  const [first, ...rest] = handlers;
  return first(request, () => run(rest, request));
}

const handlers = [checkLogin, checkOrder, placeOrder];

console.log(run(handlers, { user: 'Ada', items: ['teapot'] })); // 201 Ordered
console.log(run(handlers, { items: ['teapot'] })); // 401 Who are you?
```

<Demo {...chain} />

## Good for

- Checks that happen before the real work: login, limits, validation
- Approvals that go higher up when the amount does
- Steps you want to add, remove or reorder without touching the others

## Watch out for

- **Falling off the end.** If nobody handles it, what happens? Put something at the end that always answers.
- **The order.** Check who somebody is before you do anything expensive for them.
- **Forgetting `next()`.** The request hangs, there's no error, and you'll be looking at this for an hour.

## Where you'll meet it

Express, Django and ASP.NET middleware, and events in the browser, which bubble up through the page until something handles them.

## With AI

AI writes good individual handlers, and it can't tell where in the line yours should go. The order usually lives in one short file that's easy to skip in a review. Don't skip it. A perfect permission check placed after the thing it protects is only decoration.

## Try it

Find the list of middleware in your application. Can you explain the order? Is there one that nobody dares to move?
