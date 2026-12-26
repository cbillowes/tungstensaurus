---
description: How requests get shared between servers. Try different methods, make one server slow or break it, and see who suffers.
cover: /img/system-design/load-balancing.webp
---

import Balancer from '@site/src/components/SystemDesign/Balancer';
import Scenarios from '@site/src/components/Scenarios';
import { Check, Checklist } from '@site/src/components/SelfCheck';

# Load balancing

One server is a risk. Two servers are a question: which one gets the next request?

A load balancer answers that, thousands of times a second. It stands in front of your servers, shares out the work and stops sending people to the one that's having a bad day. It's the person at the restaurant door who knows which tables are free.

![A circus performer balancing three glowing, spinning plates on sticks](/img/system-design/load-balancing.webp)

## Try it

Make server C slow, then break it. Does the clever method always win?

<Balancer />

Did you spot the trap? **A broken server can look wonderfully idle.** That's why health checks matter more than which method you choose.

This is a simplified version. For a beautiful, animated one, visit [Sam Rose's guide to load balancing](https://samwho.dev/load-balancing/).

## Ways to choose a server

| Method | How it works | Use it when |
| --- | --- | --- |
| **Round robin** | Take turns | Requests and servers are all much alike |
| **Weighted** | Take turns, but the big server gets more | Servers differ, or you're trying out a new version on a few people |
| **Least connections** | Choose whoever's least busy | Some requests take far longer than others |
| **Two random choices** | Pick two at random, use the less busy one | You have many balancers that can't compare notes |
| **Hashing** | The same customer always goes to the same server | That server has something of theirs, such as a warm cache |

Start with round robin or least connections. You'll know when you need something else, because you'll have a graph that says so.

## Good health checks

A health check is a small question the balancer asks every few seconds: "Are you all right?" What you do with the answer is where it gets interesting.

- **Ask something real.** "Is the process running?" passes while the application sits there unable to do a thing.
- **Don't ask too much.** If the check fails when the shared database is slow, every server fails at once, and the balancer switches off your whole site to protect it.
- **Don't panic.** Wait for a few failures in a row before taking a server out, and a few successes before letting it back in.
- **Decide what happens when they all fail.** Often it's better to carry on sending requests than to send none.

Amazon has written up [the ways they got this wrong](https://aws.amazon.com/builders-library/implementing-health-checks/), which is very generous of them.

## Which kind?

**Layer 4** balancers move connections without looking inside. They're quick, and they'll carry anything. **Layer 7** balancers read the request, so they can send `/api` one way and `/images` another, handle HTTPS and retry. For a website or an API, you nearly always want layer 7.

Then use the one you already have. Your cloud provider sells one, your platform probably includes one, and [NGINX](https://nginx.org/en/docs/http/load_balancing.html), HAProxy, Envoy and Caddy are all solid if you want to run your own.

And yes, the balancer can break too. Managed ones run in several places at once. If you run your own, run two.

## What would you do?

<Scenarios
  done="Keep servers interchangeable, check them sensibly and let the balancer be boring."
  items={[
    {
      question: 'People get logged out at random since you added a second server.',
      options: [
        { answer: 'Send each person to the same server every time.', reply: 'That stops the complaints. But when that server restarts, everyone on it is logged out, and you can’t share the load evenly any more.' },
        { answer: 'Move sessions out of the server’s memory.', senior: true, reply: 'Put them in a shared store or a signed cookie. Now any server can help anyone, which is the whole point of having two.' },
        { answer: 'Go back to one server.', reply: 'It’s a fix! It also brings back the problem you added the second one for.' },
      ],
    },
    {
      question: 'Every deployment causes a small burst of errors.',
      options: [
        { answer: 'Deploy at night, when fewer people notice.', reply: 'Fewer people, same errors, and now you’re awake.' },
        { answer: 'Have clients retry.', reply: 'A good safety net, but not a cure. And you’d better hope that nobody was halfway through paying.' },
        { answer: 'Take each server out of rotation and let it finish before stopping it.', senior: true, reply: 'It’s called draining. Stop sending new requests, wait for the current ones and only then switch it off.' },
      ],
    },
    {
      question: 'You add a third server to help on a busy day. It falls over within seconds.',
      options: [
        { answer: 'Let it warm up with a little traffic first.', senior: true, reply: 'It starts with empty caches and no database connections, and "least busy" sends it everyone at once. Many balancers have a slow start setting for this.' },
        { answer: 'Add two more, in case that one was faulty.', reply: 'They fall over as well, this time in harmony.' },
        { answer: 'Restart it.', reply: 'It comes back just as cold, to an even longer queue.' },
      ],
    },
  ]}
/>

## Requests aren't all the same size

Balancers count requests, but the work behind them varies. One person loads their profile. Another exports ten years of invoices. An AI feature makes this worse, because one question gets a sentence back and the next one gets an essay.

If a few heavy requests are slowing down everybody else, put the heavy work in a queue or give it servers of its own. Don't expect the balancer to guess.

<Checklist counted="done" done="Take a bow. Keep the plates spinning.">

- <Check id="sd-lb-found">Found out what balances the load in front of the system I work on</Check>
- <Check id="sd-lb-health">Read its health check, and worked out what it would miss</Check>
- <Check id="sd-lb-stateless">Checked that any server can handle any request</Check>
- <Check id="sd-lb-drain">Deployed while requests were running, without a single error</Check>
- <Check id="sd-lb-lose">Worked out whether we'd cope with one server fewer at the busiest time</Check>

</Checklist>

## Next up

Sending people away from a broken server is a good start. Next, let's plan for everything else that breaks: [reliability](reliability.md).
