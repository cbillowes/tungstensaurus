---
sidebar_position: 1
description: What the parts of a web address mean, and why a link to your bank might not be one. Take four of them apart.
cover: /img/concepts/uri.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { takeApart } from '@site/src/components/Concepts/everyday';

# URIs and URLs

A line of text that says exactly which thing you mean, and usually where to find it.

![An explorer holding up a giant glowing map pin that's as tall as she is](/img/concepts/uri.webp)

## The idea

You use dozens a day and probably never look inside. Have a look:

<Demo {...takeApart} />

## Which is it?

- A **URI** identifies something. That's the family name.
- A **URL** also says where it is and how to get there.
- A **URN** is only a name, such as a book's ISBN.

So every URL is a URI, and almost everybody says URL for all of it. You can, too. Correcting people about this has never made anyone more popular.

## The parts

| Part | Example | Good to know |
| --- | --- | --- |
| **Scheme** | `https` | How to talk to it |
| **Host** | `shop.example` | Read it from right to left: the end is what somebody paid for |
| **Port** | `8080` | Which door. It's left out if it's the usual one |
| **Path** | `/shoes` | Which thing |
| **Query** | `?size=42` | How you'd like it: filtered, sorted, page 3 |
| **Fragment** | `#reviews` | Which part of the page. The browser keeps it and doesn't send it |

## Example

Don't build addresses by gluing text together. Somebody's name has an `&` in it.

```js
const url = new URL('https://shop.example/search');
url.searchParams.set('q', 'salt & vinegar');

console.log(url.href); // https://shop.example/search?q=salt+%26+vinegar
```

## Good addresses

- **Name things, not actions.** `/orders/7`, not `/getOrder?id=7`. The [method](http.md) says what to do with it.
- **Keep them the same.** People save them, print them and tattoo them. If you have to move something, redirect.
- **Make them readable.** If you can guess what's behind it, so can everyone else.

## Watch out for

- **Secrets in the query.** Addresses end up in histories, logs and screenshots. Put tokens in a header.
- **Numbers that count up.** If I'm order 7, I'll try 8. That's fine if you check who's asking, and a data leak if you don't.
- **Fetching any address a user gives you.** Yours might be the only server that can reach `http://localhost/admin`. It's called **SSRF**, and an allowed list of hosts helps.
- **Redirecting to any address, too.** Your trusted link now leads anywhere at all.

## With AI

Models make up links that look perfect. Check every one before you publish it, because "page not found" is the good outcome. The bad one is that someone noticed the name is free, and bought it.

Agents follow links as well, and what's on that page may contain instructions meant for them. Decide which hosts they may visit.

## Try it

Take the last link someone sent you and find the host before you open it. Do it every time from now on, and tell your family.
