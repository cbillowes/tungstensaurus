---
description: Write the recipe once, and leave a step open for others to fill in. Import two kinds of file with the same recipe.
cover: /img/patterns/template-method.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { templateMethod } from '@site/src/components/Patterns/behavioural';

# Template Method

Write the **recipe once**, and let subclasses fill in a step.

![A baker with a gingerbread cutter and a tray of differently decorated gingerbread people](/img/patterns/template-method.webp)

## The idea

The cutter gives every gingerbread person the same shape. The icing is up to you. The parent class decides which steps there are and in what order, and leaves gaps on purpose.

## Example

```js
class Import {
  // The template method. Subclasses don't touch this.
  run(file) {
    const rows = this.parse(file.trim());
    console.log(`saved ${rows.length} rows`);
    this.done();
  }

  parse() { throw new Error('Tell me how to parse this'); }
  done() {} // a hook: fill it in if you like
}

class CsvImport extends Import {
  parse(text) { return text.split('\n').map((line) => line.split(',')); }
}

class JsonImport extends Import {
  parse(text) { return JSON.parse(text); }
}

new CsvImport().run('Ada,120\nBen,80'); // saved 2 rows
```

<Demo {...templateMethod} />

## Good for

- Several jobs with the same steps, where one or two are different
- Steps that nobody should skip, such as checking, saving and cleaning up
- Frameworks. You fill in the gaps, and the framework calls you.

## Watch out for

- **Too many gaps.** If a subclass fills in seven of eight steps, there's no recipe left.
- **Reading it.** You keep jumping between parent and child to follow what's happening. Developers call this the yo-yo problem.
- **Changing the recipe.** Move a step in the parent and you've changed all the children at once.

## The lighter version

Pass the step in: `runImport(file, parseCsv)`. There's no parent and no child, and it does the same job. That's a [strategy](strategy.md), and for one or two steps it's usually the better choice.

## Where you'll meet it

Test frameworks (`setUp`, your test, `tearDown`), React's older class components, and most things you `extend` from a framework.

## With AI

"Follow the same structure as `CsvImport`" is an instruction AI follows very well. Give it one good example and a parent class that enforces the steps, and the tenth importer will look like the first. Check that it only filled in the gap. Now and then it rewrites `run()` too, to be helpful.

## Try it

Do you have two scripts that began as a copy of each other? Put them side by side. The lines that match are your recipe.
