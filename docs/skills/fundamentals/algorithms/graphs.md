---
sidebar_position: 6
description: Things, and how they're connected. Find your way across town three different ways, and see why your build tool does the same.
cover: /img/fundamentals/graphs.webp
---

import MapWalk from '@site/src/components/Fundamentals/MapWalk';

# Graphs

Things with connections between them. Nothing to do with bar charts, sadly for everyone who has ever searched for it.

![A postwoman next to a bicycle full of letters, studying a map](/img/fundamentals/graphs.webp)

## The idea

A graph has **nodes** (the things) and **edges** (the connections). Towns and roads. People and friendships. Packages and the forty other packages they can't live without.

Three questions tell you what kind you have:

- **Is there a direction?** Friendship goes both ways. Following someone doesn't.
- **Do the connections have a weight?** Minutes, euros or kilometres.
- **Can you go round in circles?** If there's a direction and you can't, it's a **directed acyclic graph**, or DAG. It's worth knowing the name, because people say it a lot.

## Find a way

<MapWalk />

Did you notice? All three do the same thing: take a place from the waiting list, visit it, and add its neighbours. The only difference is **who's next**.

```js
const streets = {
  Home: ['Park', 'Bakery'],
  Park: ['School'],
  Bakery: ['Station'],
  School: ['Library'],
  Station: ['Museum'],
  Library: ['Museum'],
  Museum: [],
};

function fewestStreets(start, goal) {
  const waiting = [[start]];
  const seen = new Set([start]);
  for (const path of waiting) {
    const place = path.at(-1);
    if (place === goal) return path;
    for (const next of streets[place]) {
      if (seen.has(next)) continue;
      seen.add(next);
      waiting.push([...path, next]);
    }
  }
  return null;
}

console.log(fewestStreets('Home', 'Museum')); // [ 'Home', 'Bakery', 'Station', 'Museum' ]
```

That's a breadth-first search. The `seen` set matters most: without it, the first circle in the map keeps you walking forever.

## What has to come first?

**Topological sorting** puts a DAG in an order where nothing comes before the things it needs. You use it every day without being introduced:

- Your build tool, working out what to compile first
- Your package manager, installing things
- A pipeline, a spreadsheet, or getting dressed (socks, *then* shoes)

If there's a circle, no such order exists. That's what a "circular dependency" error is trying to tell you.

## Which one?

| You want | Use |
| --- | --- |
| The fewest steps | Breadth-first search |
| To visit everything, or find circles | Depth-first search |
| The cheapest way | Dijkstra |
| The cheapest way, and you know roughly where the goal is | A* |
| The cheapest way, when some costs are negative | Bellman-Ford |
| An order that respects what depends on what | Topological sort |
| To connect everything as cheaply as possible | A minimum spanning tree (Kruskal or Prim) |
| The most that can flow from one end to the other | Maximum flow (Ford-Fulkerson) |

You need to understand the first three and recognise the others.

## Watch out for

- **Forgetting where you've been.** See above. Everybody does it once.
- **Popular nodes.** Most people have 200 followers and one has 90 million. Your code will find that one.
- **Buying a graph database too early.** An ordinary table with "from" and "to" columns goes a long way.

## With AI

Many AI workflows are graphs: steps, with arrows between them. If there are circles, such as an agent that keeps trying until it's happy, give it a limit. An endless loop is a nuisance. An endless loop that pays for each step is a nuisance with an invoice.

AI is also good at spotting that your problem *is* a graph. Describe it in plain words and ask which known problem it resembles.

## Try it

Draw which parts of your system call which other parts. Look for circles, and for the one that everything depends on. That's a graph, and also a list of things to worry about.
