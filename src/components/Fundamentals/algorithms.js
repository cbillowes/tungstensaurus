const number = (value) => value.toLocaleString('en-GB');
const plural = (count, word) => `${number(count)} ${word}${count === 1 ? '' : 's'}`;

/* Growth */

const STEPS_PER_SECOND = 1e8;
const AGE_OF_THE_UNIVERSE = 4.35e17;
const UNITS = [
  ['year', 31557600],
  ['day', 86400],
  ['hour', 3600],
  ['minute', 60],
  ['second', 1],
  ['millisecond', 1e-3],
  ['microsecond', 1e-6],
];

/** How long a number of steps takes, in words. Works from the logarithm, as 2ⁿ gets silly. */
function duration(log10Steps) {
  const seconds = 10 ** (log10Steps - Math.log10(STEPS_PER_SECOND));
  if (seconds > AGE_OF_THE_UNIVERSE) return 'longer than the universe has existed';
  if (seconds < 1e-6) return 'less than a microsecond';
  const [unit, size] = UNITS.find(([, s]) => seconds >= s);
  const amount = seconds / size;
  return plural(amount < 10 ? Math.round(amount * 10) / 10 : Math.round(amount), unit);
}

const GROWTH = [
  ['O(1)      ', () => 0],
  ['O(log n)  ', (n) => Math.log10(Math.log2(n))],
  ['O(n)      ', (n) => Math.log10(n)],
  ['O(n log n)', (n) => Math.log10(n * Math.log2(n))],
  ['O(n²)     ', (n) => 2 * Math.log10(n)],
  ['O(2ⁿ)     ', (n) => n * Math.log10(2)],
];

const GROWTH_NOTES = {
  10: 'With ten items, everything is instant. This is why every algorithm works on your machine.',
  1000: 'Still fine, apart from the last one. O(2ⁿ) has already outlived the sun.',
  1000000: 'Here’s the loop inside a loop you forgot about. O(n²) went from ten milliseconds to hours, while O(n log n) hasn’t broken a sweat.',
  1000000000: 'O(log n) still only needs about 30 steps. O(n²) needs centuries, and your users have stopped waiting.',
};

export const growth = {
  heading: 'Give it more to do',
  start: { n: 10 },
  controls: [
    { label: 'Number of items', key: 'n', options: [[10, '10'], [1000, '1,000'], [1000000, 'A million'], [1000000000, 'A billion']] },
  ],
  show: ({ n }) => ({
    code: GROWTH.map(([name, log]) => `${name}  ${duration(log(n))}`),
    note: `${GROWTH_NOTES[n]} (This assumes a hundred million steps per second.)`,
  }),
};

/* Searching */

const LAST = 100;
const middle = ({ low, high }) => Math.floor((low + high) / 2);

const guess = (change) => (state) =>
  state.found || state.low > state.high ? {} : { ...change(state), guesses: state.guesses + 1 };

export const guessing = {
  heading: `Think of a number from 1 to ${LAST}`,
  start: { low: 1, high: LAST, guesses: 0, found: false },
  controls: [
    {
      actions: [
        ['Mine is lower', guess((state) => ({ high: middle(state) - 1 }))],
        ['Mine is higher', guess((state) => ({ low: middle(state) + 1 }))],
        ['That’s it!', guess(() => ({ found: true }))],
      ],
    },
  ],
  show: (state) => {
    const { low, high, guesses, found } = state;
    if (low > high) {
      return {
        code: ['numbers left: 0', 'Is it… none of them?'],
        note: 'There’s nothing left, so one of your answers wasn’t true. Binary search has the same problem with a list that isn’t sorted: it doesn’t complain, it just doesn’t find anything.',
      };
    }
    const left = high - low + 1;
    return {
      code: [
        `numbers left: ${found ? 1 : left}${found ? '' : `  (${low} to ${high})`}`,
        found ? `It’s ${middle(state)}!` : `Is it ${middle(state)}?`,
      ],
      note: found
        ? `Found in ${guesses === 1 ? 'one guess' : `${guesses} guesses`}. It never takes more than 7. For a million numbers, it never takes more than 20.`
        : guesses
          ? 'Each answer throws away about half of what’s left.'
          : 'Keep it in your head. The computer always asks about the middle.',
    };
  },
};

/* Hashing */

const NAMES = ['Ada', 'Ben', 'Cleo', 'Dev', 'Eve', 'Finn', 'Gus', 'Hana'];
const letters = (name) => [...name].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
const HASHES = {
  good: letters,
  length: (name) => name.length,
  same: () => 3,
};

export const hashing = {
  heading: 'Hang eight coats in a cloakroom',
  start: { hash: 'good', hooks: 8 },
  controls: [
    { label: 'How to pick a hook', key: 'hash', options: [['good', 'Add up the letters'], ['length', 'Length of the name'], ['same', 'Always hook 3']] },
    { label: 'Number of hooks', key: 'hooks', options: [[4, '4'], [8, '8'], [16, '16']] },
  ],
  show: ({ hash, hooks }) => {
    const rows = Array.from({ length: hooks }, () => []);
    NAMES.forEach((name) => rows[HASHES[hash](name) % hooks].push(name));
    const most = Math.max(...rows.map((row) => row.length));
    return {
      code: [
        ...rows.map((row, i) => `${String(i).padStart(2)}: ${row.join(', ')}`),
        `most coats on one hook: ${most}`,
      ],
      note:
        hash === 'same'
          ? 'Every coat is on one hook, so you look through all of them. That’s a list wearing a hash table’s name badge. More hooks don’t help.'
          : hash === 'length'
            ? 'Most names have three or four letters, so most hooks stay empty. A good hash function spreads things out even when they look alike.'
            : hooks === 4
              ? 'Eight coats on four hooks have to share. Real hash tables notice this and move everything to a bigger one.'
              : 'Nicely spread, though a few still share. Collisions are normal. What matters is that the piles stay small.',
    };
  },
};

/* Trees */

const ARRIVALS = {
  mixed: [40, 20, 60, 10, 30, 50, 70],
  sorted: [10, 20, 30, 40, 50, 60, 70],
};

function insert(node, value) {
  if (!node) return { value };
  return value < node.value
    ? { ...node, left: insert(node.left, value) }
    : { ...node, right: insert(node.right, value) };
}

function pathTo(node, value) {
  if (!node || node.value === value) return node ? [value] : [];
  return [node.value, ...pathTo(value < node.value ? node.left : node.right, value)];
}

/** The tree on its side, one line per value, with the values on the path marked. */
function draw(node, path, depth = 0) {
  if (!node) return [];
  return [
    `${'    '.repeat(depth)}${node.value}${path.includes(node.value) ? ' ←' : ''}`,
    ...draw(node.left, path, depth + 1),
    ...draw(node.right, path, depth + 1),
  ];
}

export const searchTree = {
  heading: 'Grow a tree, then look for a number',
  start: { order: 'mixed', target: 70 },
  controls: [
    { label: 'The numbers arrive', key: 'order', options: [['mixed', 'In a mixed order'], ['sorted', 'Already sorted']] },
    { label: 'Look for', key: 'target', options: [[10, '10'], [50, '50'], [70, '70']] },
  ],
  show: ({ order, target }) => {
    const tree = ARRIVALS[order].reduce(insert, null);
    const path = pathTo(tree, target);
    return {
      code: [...draw(tree, path), `${path.join(' → ')}  (${plural(path.length, 'look')})`],
      note:
        order === 'mixed'
          ? 'Under each number, the smaller side comes first and the larger side second. Each look rules out about half of the tree, so seven numbers need at most three looks.'
          : `Each number was larger than the last, so the tree never branched. It’s a list with ambitions.${target === 10 ? ' At least 10 is at the top.' : ''} Balanced trees rearrange themselves to stop this.`,
    };
  },
};

/* Divide and conquer */

const chunk = (list, size) =>
  list.length <= size ? [list] : [list.slice(0, size), ...chunk(list.slice(size), size)];
const row = (groups) => groups.map((group) => `[${group.join(' ')}]`).join(' ');

const PILE = [7, 2, 9, 4, 1, 8, 3, 6];
const sorted = (list) => [...list].sort((a, b) => a - b);
const MERGE_STEPS = [
  [[PILE], 'Eight numbers to sort. That sounds like work, so don’t do it yet.'],
  [chunk(PILE, 4), 'Cut it in half. You now have two smaller problems and still no answers.'],
  [chunk(PILE, 2), 'And again. This is called making progress.'],
  [chunk(PILE, 1), 'A list with one number is already sorted. The problem got so small that it disappeared.'],
  [chunk(PILE, 2).map(sorted), 'Now put them back together in pairs, smallest first.'],
  [chunk(PILE, 4).map(sorted), 'Merging two sorted lists is easy: keep taking the smaller of the two front numbers.'],
  [[sorted(PILE)], 'Sorted! Nobody ever sorted eight numbers. They only cut and merged.'],
];

export const divide = {
  heading: 'Sort without sorting',
  start: { step: 0 },
  controls: [
    {
      actions: [
        ['Next step', ({ step }) => ({ step: Math.min(step + 1, MERGE_STEPS.length - 1) })],
        ['Back', ({ step }) => ({ step: Math.max(step - 1, 0) })],
      ],
    },
  ],
  show: ({ step }) => ({
    code: MERGE_STEPS.slice(0, step + 1).map(([groups]) => row(groups)),
    note: MERGE_STEPS[step][1],
  }),
};

/* Greedy */

const COINS = { euro: [50, 20, 10, 5, 2, 1], odd: [4, 3, 1] };

function greedyChange(coins, amount) {
  const used = [];
  let left = amount;
  coins.forEach((coin) => {
    while (left >= coin) {
      used.push(coin);
      left -= coin;
    }
  });
  return used;
}

function bestChange(coins, amount) {
  const best = [[]];
  for (let sum = 1; sum <= amount; sum += 1) {
    best[sum] = coins
      .filter((coin) => coin <= sum)
      .map((coin) => [coin, ...best[sum - coin]])
      .reduce((a, b) => (b.length < a.length ? b : a));
  }
  return best[amount];
}

export const change = {
  heading: 'Give change with as few coins as possible',
  start: { coins: 'euro', amount: 6 },
  controls: [
    { label: 'Your coins', key: 'coins', options: [['euro', '50, 20, 10, 5, 2, 1'], ['odd', '4, 3, 1']] },
    { label: 'Change to give', key: 'amount', options: [[6, '6'], [8, '8'], [10, '10'], [13, '13']] },
  ],
  show: ({ coins, amount }) => {
    const greedy = greedyChange(COINS[coins], amount);
    const best = bestChange(COINS[coins], amount);
    const same = greedy.length === best.length;
    return {
      code: [
        `greedy:   ${greedy.join(' + ')}  (${plural(greedy.length, 'coin')})`,
        `best:     ${best.join(' + ')}  (${plural(best.length, 'coin')})`,
        same ? 'Greedy got it right' : 'Greedy lost',
      ],
      note: same
        ? coins === 'euro'
          ? 'Always take the biggest coin that fits. With these coins it works for every amount, which is no accident: somebody designed them.'
          : 'It worked this time. That’s the danger: with these coins, greedy is right often enough to pass your tests.'
        : 'Grabbing the 4 looked clever and left an awkward amount behind. Greedy never goes back to change its mind.',
    };
  },
};

/* Dynamic programming */

/** The number of calls fib(n) makes without remembering anything. */
function plainCalls(n) {
  let [before, now] = [1, 1];
  for (let i = 2; i <= n; i += 1) [before, now] = [now, before + now + 1];
  return now;
}

export const notebook = {
  heading: 'Give the function a notebook',
  start: { n: 10, notes: false },
  controls: [
    { label: 'Work out', key: 'n', options: [[5, 'fib(5)'], [10, 'fib(10)'], [30, 'fib(30)'], [50, 'fib(50)']] },
    { label: 'Memory', key: 'notes', options: [[false, 'Forgets everything'], [true, 'Writes answers down']] },
  ],
  show: ({ n, notes }) => {
    const calls = notes ? 2 * n - 1 : plainCalls(n);
    return {
      code: [
        `fib(${n})`,
        ...(notes ? [`answers written down: ${n - 1}`] : []),
        `function calls: ${number(calls)}`,
      ],
      note: notes
        ? 'Every answer is worked out once and looked up after that. The work grows in a straight line.'
        : n === 50
          ? 'That’s about 40 billion calls to work out the same 51 answers. It’s a very hard-working function.'
          : n === 5
            ? 'Not too bad. But fib(1) has already been worked out five times.'
            : 'It keeps solving problems it has solved before. Now give it a notebook.',
    };
  },
};

/* Strings */

const COMMANDS = ['commit', 'checkout', 'push', 'pull', 'status', 'stash'];

/** The fewest letters to add, remove or replace to turn one word into the other. */
export function distance(from, to) {
  let previous = Array.from({ length: to.length + 1 }, (_, i) => i);
  [...from].forEach((letter, i) => {
    const current = [i + 1];
    [...to].forEach((other, j) => {
      current.push(Math.min(
        previous[j + 1] + 1,
        current[j] + 1,
        previous[j] + (letter === other ? 0 : 1),
      ));
    });
    previous = current;
  });
  return previous[to.length];
}

export const didYouMean = {
  heading: 'Did you mean…?',
  start: { typed: 'comit' },
  controls: [
    { label: 'You typed: git', key: 'typed', options: ['comit', 'psuh', 'stats', 'puhs', 'banana'].map((word) => [word, word]) },
  ],
  show: ({ typed }) => {
    const ranked = COMMANDS.map((word) => [word, distance(typed, word)]).sort((a, b) => a[1] - b[1]);
    const [, closest] = ranked[0];
    const winners = ranked.filter(([, d]) => d === closest).map(([word]) => word);
    const close = closest <= 2;
    return {
      code: [
        ...ranked.map(([word, d]) => `${word.padEnd(9)} ${plural(d, 'change')} away`),
        close ? `Did you mean ${winners.join(' or ')}?` : 'No idea what you mean',
      ],
      note: !close
        ? 'Everything is far away, so it’s better to suggest nothing. Knowing when to be quiet is part of the algorithm.'
        : winners.length > 1
          ? 'It’s a tie! Real tools break ties by looking at what people type most.'
          : 'It counts the letters you’d have to add, remove or replace. The smallest number wins.',
    };
  },
};

/* Bits */

export const permissions = {
  heading: 'Keep three answers in one number',
  start: { read: true, write: false, run: true },
  controls: [
    { label: 'You may', toggles: [['read', 'Read (4)'], ['write', 'Write (2)'], ['run', 'Run (1)']] },
  ],
  show: ({ read, write, run }) => {
    const mode = (read ? 4 : 0) | (write ? 2 : 0) | (run ? 1 : 0);
    return {
      code: [
        `binary:    ${mode.toString(2).padStart(3, '0')}`,
        `can write: mode & 2 → ${mode & 2}`,
        `mode = ${mode}`,
      ],
      note:
        mode === 7
          ? 'Everything is on. Three of these make chmod 777, the traditional way to fix a permission problem and cause a security one.'
          : mode === 0
            ? 'All off. It’s very secure, and nobody can use it.'
            : 'Each switch is one bit, so every combination has its own number. This is what chmod has been doing to you all along.',
    };
  },
};

/* Numerical */

export const floats = {
  heading: 'Add up a lot of 10 cent coins',
  start: { count: 3, unit: 'euros' },
  controls: [
    { label: 'How many', key: 'count', options: [[3, '3'], [10, '10'], [1000, '1,000'], [1000000, 'A million']] },
    { label: 'Count in', key: 'unit', options: [['euros', 'Euros (0.1)'], ['cents', 'Cents (10)']] },
  ],
  show: ({ count, unit }) => {
    const step = unit === 'euros' ? 0.1 : 10;
    let sum = 0;
    for (let i = 0; i < count; i += 1) sum += step;
    return {
      code: [
        `for each of ${number(count)} coins: sum += ${step}`,
        unit === 'euros' ? `sum = ${sum}` : `sum = ${sum} cents = €${(sum / 100).toFixed(2)}`,
      ],
      note:
        unit === 'cents'
          ? 'Whole numbers are exact. Count the smallest unit and only turn it into euros when you show it to somebody.'
          : 'Binary can’t write 0.1 exactly, just as decimals can’t write ⅓. Each coin is wrong by almost nothing, and almost nothing adds up. Your accountant will find it.',
    };
  },
};

/* Randomized */

const throwDarts = (count) => ({ hits, thrown }) => {
  let more = 0;
  for (let i = 0; i < count; i += 1) {
    if (Math.random() ** 2 + Math.random() ** 2 <= 1) more += 1;
  }
  return { hits: hits + more, thrown: thrown + count };
};

export const darts = {
  heading: 'Find π by throwing darts badly',
  start: { hits: 0, thrown: 0 },
  controls: [
    { actions: [['Throw 10', throwDarts(10)], ['Throw 1,000', throwDarts(1000)], ['Throw 100,000', throwDarts(100000)]] },
  ],
  show: ({ hits, thrown }) => {
    const estimate = (4 * hits) / thrown;
    return {
      code: thrown
        ? [`${number(hits)} of ${number(thrown)} landed in the quarter circle`, `π ≈ 4 × hits ÷ throws = ${estimate.toFixed(4)}`]
        : ['Nobody has thrown anything yet'],
      note: !thrown
        ? 'The board is a square with a quarter circle drawn in it. You throw without aiming, so the share that lands in the circle tells you how big it is.'
        : `You’re ${Math.abs(estimate - Math.PI).toFixed(4)} away. ${
          thrown < 1000
            ? 'With so few darts, it’s mostly luck.'
            : 'More darts help, but slowly: to be ten times as accurate, you need about a hundred times as many.'
        }`,
    };
  },
};

/* Parallel */

export const speedUp = {
  heading: 'Hire more workers',
  start: { share: 90, workers: 4 },
  controls: [
    { label: 'Work that can be shared', key: 'share', options: [[50, '50%'], [90, '90%'], [99, '99%']] },
    { label: 'Workers', key: 'workers', options: [[1, '1'], [4, '4'], [16, '16'], [1000, '1,000']] },
  ],
  show: ({ share, workers }) => {
    const alone = 100 - share;
    const together = share / workers;
    const total = alone + together;
    const minutes = (value) => `${Math.round(value * 10) / 10} min`;
    return {
      code: [
        `one at a time: ${minutes(alone)}`,
        `shared:        ${minutes(together)}`,
        `total: ${minutes(total)}, ${Math.round((100 / total) * 10) / 10}× as fast`,
      ],
      note:
        workers === 1
          ? 'One worker takes 100 minutes. Now get them some help.'
          : workers === 1000
            ? `A thousand workers, and it’s still not ${100 / alone}× as fast. What decides everything is the ${plural(alone, 'minute')} of work that nobody can share. This is called Amdahl’s law.`
            : 'The shared part shrinks and the rest doesn’t. In real life, handing out the work takes time too.',
    };
  },
};
