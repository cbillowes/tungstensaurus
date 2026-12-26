---
title: Strings
sidebar_position: 10
description: Text looks simple and isn't. Mistype a Git command, see how "did you mean" works, and learn why one emoji can have length 8.
cover: /img/fundamentals/string.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import { didYouMean } from '@site/src/components/Fundamentals/algorithms';

# Strings

Finding, comparing and cutting up text, without getting tangled.

![A ginger cat completely tangled in teal string, pretending that it was the plan](/img/fundamentals/string.webp)

## The idea

Text is a list of characters, so you can search it and compare it like any other list. The most useful question is often not "are these the same?" but "**how different are they?**"

One way to measure that is the **edit distance**: the smallest number of letters you'd have to add, remove or replace to turn one word into the other.

<Demo {...didYouMean} />

It's worked out with [dynamic programming](dynamic-programming.md). First compare the beginnings of the words, then use those answers for the longer parts.

## What's in the toolbox

| You want to | Use |
| --- | --- |
| Find a word in a text | `includes` or `indexOf`. They're faster than anything you'd write. |
| Find a pattern, such as a date | A regular expression |
| Search for many words at once | Aho-Corasick, usually through a library |
| Search millions of documents | A search engine, or your database's full-text search |
| Handle typos | Edit distance |
| Suggest endings | A [trie](../data-structures/types.md#the-clever-extras) |
| Compare meaning | Vectors from an AI model |
| Read JSON, HTML or code | A **parser**. Not a regular expression. Please. |

The famous search algorithms, such as **Knuth-Morris-Pratt**, **Boyer-Moore** and **Rabin-Karp**, share one idea: when a match fails, use what you've learned so far instead of starting again one letter further on.

## How long is a string?

```js
const family = '👨‍👩‍👧';

console.log(family.length); // 8
console.log([...family].length); // 5
console.log([...new Intl.Segmenter().segment(family)].length); // 1
```

They're all correct. The first counts what JavaScript stores, the second counts Unicode characters (three people and the two invisible joiners between them), and the third counts what a person sees. If you cut text at 100 "characters", you may cut a family in half.

## Watch out for

- **The same letter, written in two ways.** "é" can be one character, or an "e" with an accent added. They look the same and aren't equal. Use `normalize()` before you compare.
- **Names.** People have one name, or five, or an apostrophe. Accept what they type.
- **Slow regular expressions.** A pattern like `(a+)+$` can take forever on the wrong input. In 2019, one regular expression took down a good part of Cloudflare's network.
- **Building queries out of strings.** That's how SQL injection happens. Use parameters.

## With AI

Models don't see letters. They see **tokens**, which are pieces of words. That's why a model can write you a sonnet and still miscount the letters in "strawberry", and it's also how you're billed. If you need something counted or cut exactly, ask for code that does it, and run the code.

The same goes for regular expressions. AI writes them well and explains them even better. Ask for five things that should match and five that shouldn't, and keep them as tests.

## Try it

Put `👨‍👩‍👧`, `O'Brien`, `Zoë` and a very, very long name into a form you've built. Then look at what comes out in the email, the export and the PDF.
