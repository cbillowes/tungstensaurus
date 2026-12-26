---
title: Load balancers at work
sidebar_position: 3
description: What else the thing in front of your servers can do. Release a bug to 1% of people instead of all of them.
cover: /img/concepts/load-balancers.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { canary } from '@site/src/components/Concepts/scale';

# Load balancers at work

Everything goes past it, so it's a good place to make decisions.

![A stern traffic officer with a whistle and glowing gloves, stopping one side and waving on the other](/img/concepts/load-balancers.webp)

## The idea

A load balancer shares requests between servers. The [load balancing](../../system-design/fundamentals/load-balancing.md) page lets you play with how it chooses one, and break a server.

But it doesn't have to share them *equally*. Once you can say "a few of them go over there", you can try a new version on a small group first. That's a **canary release**, named after the birds that miners took underground. Here, the birds are your users, and they'd rather not know:

<Demo {...canary} />

## What else it does

| Job | Why there |
| --- | --- |
| **Handles HTTPS** | One place for certificates, and one place to forget to renew them |
| **Sends paths to different services** | `/api` goes one way and `/images` another |
| **Says no** | Limits how often one client can ask |
| **Releases** | A few people first, then everyone. Or switch all at once, and back again |
| **Empties a server** | Lets it finish before you restart it |
| **Keeps the logs** | It's the only one that saw everything |

## Example

In NGINX, that's a handful of lines:

```nginx
upstream shop {
  least_conn;
  server shop-1:8080 weight=9;
  server shop-2:8080 weight=1;   # the new version
}

server {
  listen 443 ssl;
  # certificates left out

  location /api/ {
    proxy_pass http://shop;
    proxy_read_timeout 5s;       # don't wait forever
  }
}
```

Most cloud balancers have the same options, with more clicking.

## Watch out for

- **A canary nobody looks at.** Compare its errors with those of the old version, and go back automatically if they're worse. Otherwise it's only a slower way to release a bug.
- **Two versions at once.** For a while, both use the same database. Neither may [surprise the other](../../../senior/evolving-systems/zero-downtime-migrations.md).
- **Everybody has the same address.** Behind a balancer, every request seems to come from the balancer. The real address is in a header such as `X-Forwarded-For`, and you should only believe it if your own balancer wrote it.
- **Business rules in the configuration.** Someone will look for that discount for days.

## With AI

AI is handy with configuration files, and it'll also invent an option that sounds as if it should exist. `nginx -t` checks a file before you use it, and other tools have something similar. Run it every time.

You can release a new prompt or model in the same way. Send it 5% of the questions, compare the answers, and then decide.

## Try it

How would you undo your last release? How long would it take, and who knows how? If the answer's a name, fix that first.
