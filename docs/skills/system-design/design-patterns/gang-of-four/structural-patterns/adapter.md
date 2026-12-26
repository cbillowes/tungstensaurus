---
description: Make something fit where it wasn't designed to go. Swap a payment provider without touching the checkout.
cover: /img/patterns/adapter.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { adapter } from '@site/src/components/Patterns/structural';

# Adapter

Wrap something so that it **fits where a different shape is expected**.

![A traveller staring at a plug, with a tangle of travel adapters in the other hand](/img/patterns/adapter.webp)

## The idea

Your charger works, and so does the socket in the hotel. They just disagree about holes. You don't rewire the hotel, and you don't cut up the charger. You buy a small adapter at the airport, for the price of a car.

## Example

```js
// The checkout expects pay(euros)
const checkout = (provider) => provider.pay(49.5);

// The new bank wants charge({ cents, currency })
const newBank = {
  charge: ({ cents, currency }) => `charged ${cents} ${currency} cents`,
};

class NewBankAdapter {
  constructor(bank) { this.bank = bank; }

  pay(euros) {
    return this.bank.charge({ cents: Math.round(euros * 100), currency: 'EUR' });
  }
}

console.log(checkout(new NewBankAdapter(newBank))); // charged 4950 EUR cents
```

<Demo {...adapter} />

## Good for

- Libraries and APIs you can't change
- Old code that works and that everybody is slightly afraid of
- Moving from one supplier to another, one step at a time
- Keeping a supplier's odd names out of the rest of your code

## Watch out for

- **Business rules sneaking in.** An adapter translates. If it starts deciding who gets a discount, it's got ideas above its station.
- **Lost details.** The new bank reports five kinds of error, and your interface only knows one. Decide what to do with the others.
- **Units.** Euros and cents, metres and feet, seconds and milliseconds. Expensive things have crashed over this, including a spacecraft.

## With AI

This is a perfect job for AI. There's a shape on each side, a small gap between them, and tests that are easy to write. Give it both interfaces and check the edges yourself: rounding, time zones, empty values and errors. It will translate the happy path beautifully and forget that the bank can say no.

## Try it

Pick a library you use in many files. If you had to replace it tomorrow, how many of them would change? An adapter makes the answer "one".
