---
sidebar_position: 2
description: How browsers and servers talk. Send a request, send it again and find out which methods are safe to repeat.
cover: /img/concepts/http.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { sendTwice } from '@site/src/components/Concepts/everyday';

# HTTP

A polite conversation: you ask for something, and you get an answer with a number on it.

![A dutiful pigeon in a postal cap saluting and handing over a glowing letter](/img/concepts/http.webp)

## The idea

Every page, app and API you use runs on this. The client sends a **request**, the server sends a **response**, and then the server forgets you ever met. That's called **stateless**. If it needs to know who you are, you have to tell it every time, usually with a cookie or a token.

```http
GET /orders/7 HTTP/1.1
Host: shop.example
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: private, max-age=60

{ "id": 7, "item": "tea" }
```

It's that readable. Newer versions pack it more tightly and travel faster, but the ideas haven't changed.

## Methods

The method says what you'd like to happen. The interesting part is what happens the second time:

<Demo {...sendTwice} />

| Method | Means | Safe to repeat? |
| --- | --- | --- |
| **GET** | Show me | Yes, and it shouldn't change anything |
| **POST** | Here's a new one, or please do this | No, unless you [make it so](../key-concepts/idempotency.md) |
| **PUT** | Replace it with this | Yes |
| **PATCH** | Change these parts | It depends |
| **DELETE** | Remove it | Yes |
| **HEAD** | Only the headers, please | Yes |
| **OPTIONS** | What may I do here? | Yes |

There are also CONNECT and TRACE, which you'll meet mostly in quizzes.

## Status codes

The first digit tells you whose problem it is:

| Code | In short | You'll meet |
| --- | --- | --- |
| **2xx** | Here you go | 200 OK, 201 Created, 204 nothing to add |
| **3xx** | It's over there | 301 moved for good, 304 your copy's still fine |
| **4xx** | You did something wrong | 400 can't read that, 401 who are you?, 403 I know who you are, and no, 404 not here, 409 conflict, 429 slow down |
| **5xx** | We did something wrong | 500 oops, 502 and 504 the server behind me is having a day, 503 come back later |

And 418 means "I'm a teapot". It began as an April Fools' joke in 1998, and the internet has [refused to let it go](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/418).

## Watch out for

- **`200 OK` with an error inside.** Every monitor, cache and client believes the number.
- **A GET that changes something.** A crawler will visit `/delete?id=7`, and it'll be very thorough.
- **401 and 403.** The first means "log in", the second means "logging in won't help".
- **CORS.** It decides which *websites* may read your answers in a browser. It doesn't protect your API from anybody with a terminal.
- **Plain HTTP.** Without the S, everyone on the way can read it and change it.

## With AI

AI writes the call and forgets the bad day. Ask it what happens with a timeout, a 429 and a 500, and whether it's safe to try again.

If your service answers with clear codes and helpful errors, agents get along with it, too. "400: `date` must look like 2026-03-01" gets fixed on the next try. "Something went wrong" gets tried eleven more times.

## Try it

Run `curl -i https://example.com` and read the headers. Then do the same with a page you built, and look up the one you don't recognise. [MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP) knows them all.
