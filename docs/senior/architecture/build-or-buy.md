---
sidebar_position: 3
description: How to decide whether to build software, buy it or use open source, and what each choice really costs over time.
---

# Build or buy

Engineers underestimate the cost of building. Everyone else underestimates the cost of buying. You get to stand in the middle.

## The situation

Your company needs to send customers email, SMS and in-app notifications. A supplier quotes $2,000 a month. Someone on the team says, "I could build that in two weeks." They probably could build *something* in two weeks.

## Your options

| Option | Good when | What it costs you |
| --- | --- | --- |
| Build | It's part of why customers choose you, or nothing on the market fits | Maintenance for as long as it lives, and whatever you didn't build instead |
| Buy | It's a solved problem and somebody else's speciality | Fees that grow with you, integration work and limited control |
| Run open source yourself | You need control, and you have people who can operate it | Upgrades, security patches and being your own support desk |
| Do without | The need is smaller than it sounded | An awkward conversation |

## How to choose

**Ask whether it sets you apart.** Nobody picks a shop for its password reset emails. Build what makes you different and buy the rest, unless the price or the fit rules it out.

**Compare the whole cost over about three years.** The two-week version leaves out delivery retries, unsubscribe rules, templates, bounced addresses, rate limits, monitoring and the day a provider changes its API.

A rough sum is enough. If building takes six weeks and upkeep takes two days a month, that's about 100 working days over three years. Put your own daily cost next to it and compare it with $72,000 in fees, plus the days it takes to integrate and manage the supplier. Do the sum honestly and it can go either way.

**Check how you'd leave.** Can you export your data? Is the supplier wrapped in one module, or scattered through the code? You don't need a layer that supports five suppliers. You do need to know where the edges are.

**My default:** buy it, keep it behind a thin interface of your own and revisit when the bill or the limits begin to hurt.

## What goes wrong

- **"It's just a..."** The happy path is the cheap part. Ask what's in the other 80%.
- **Buying, then bending it.** If you need to customise most of a product, you're building on foundations you can't change.
- **Forgetting the people.** Security review, legal, procurement and training all take time. Start them early or they'll become your deadline.
- **Building because it's interesting.** A perfectly human reason. Just say it out loud and see if it survives.

## Questions to ask

- If we build it, who looks after it when the person who wrote it leaves?
- What does the price look like at ten times our size?
- What happens to us if the supplier is down for a day, doubles its prices or shuts down?
- What won't we do this quarter if we do this?

## Try it this week

Choose something your team built that it could have bought, or the other way round. Estimate what it has cost so far, including the time nobody tracked. Would you make the same choice today?

## Read more

- [Making trade-offs](making-trade-offs.md), for recording the decision
- [Choose Boring Technology](https://mcfunley.com/choose-boring-technology) by Dan McKinley
